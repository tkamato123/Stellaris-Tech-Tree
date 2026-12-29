(() => {
  'use strict';

  const DATA = window.TECH_DATA;
  const api = window.atlas;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const DOMAIN_ORDER = ['physics', 'society', 'engineering', 'events'];
  const TIER_LABEL = ['T0', 'T1', 'T2', 'T3', 'T4', 'T5'];

  if (!DATA) {
    document.body.innerHTML = '<div style="color:#ddd;padding:40px;font-family:sans-serif">科技数据加载失败。</div>';
    return;
  }

  // Add stable keys + indexes without duplicating the generated bundle.
  const nodeByKey = new Map();
  const nodesByDomain = new Map(DOMAIN_ORDER.map((id) => [id, []]));
  for (const node of DATA.nodes) {
    node.key = node.domain + ':' + node.id;
    nodeByKey.set(node.key, node);
    nodesByDomain.get(node.domain).push(node);
  }

  const edgeByDomain = new Map(DOMAIN_ORDER.map((id) => [id, []]));
  const nextMap = new Map();
  const prevMap = new Map();
  for (const edge of DATA.edges) {
    const a = nodeByKey.get(edge.domain + ':' + edge.from);
    const b = nodeByKey.get(edge.domain + ':' + edge.to);
    if (!a || !b) continue;
    const item = { from: a, to: b };
    edgeByDomain.get(edge.domain).push(item);
    if (!nextMap.has(a.key)) nextMap.set(a.key, []);
    if (!prevMap.has(b.key)) prevMap.set(b.key, []);
    nextMap.get(a.key).push(b);
    prevMap.get(b.key).push(a);
  }

  const domainById = new Map(DATA.domains.map((d) => [d.id, d]));
  const catMeta = DATA.categories;

  // The source tables place a handful of nodes only 150px apart. At reading zoom
  // their cards overlap, so separate every colliding pair vertically once.
  function resolveNodeOverlaps() {
    for (const domain of DATA.domains) {
      const list = nodesByDomain.get(domain.id).slice().sort((a, b) => (a.x - b.x) || (a.y - b.y));
      const placed = [];
      for (const node of list) {
        let shift = 0;
        let guard = 0;
        while (guard < 24 && placed.some((p) => Math.abs(p.x - node.x) < 225 && Math.abs(p.y - (node.y + shift)) < 160)) {
          shift += 220;
          guard++;
        }
        node.y += shift;
        placed.push(node);
      }
      domain.stats.bounds.minX = 160;
      domain.stats.bounds.minY = 140;
      domain.stats.bounds.maxX = Math.max(160, ...list.map((n) => n.x));
      domain.stats.bounds.maxY = Math.max(140, ...list.map((n) => n.y));
    }
  }
  // The wiki export already has a clean 300x85 card grid; keep its positions.
  if (!DATA.preLaidOut) resolveNodeOverlaps();

  // More air between rows and tier columns so orthogonal routes get their own room.
  function expandLayoutSpacing() {
    const xFactor = 1.32;
    const yFactor = 1.8;
    for (const domain of DATA.domains) {
      const nodes = nodesByDomain.get(domain.id);
      for (const node of nodes) {
        node.x = 160 + (node.x - 160) * xFactor;
        node.y = 140 + (node.y - 140) * yFactor;
      }
      domain.stats.bounds.minX = Math.min(...nodes.map((n) => n.x));
      domain.stats.bounds.maxX = Math.max(...nodes.map((n) => n.x));
      domain.stats.bounds.minY = Math.min(...nodes.map((n) => n.y));
      domain.stats.bounds.maxY = Math.max(...nodes.map((n) => n.y));
    }
  }
  if (!DATA.preLaidOut) expandLayoutSpacing();
  const iconCache = new Map();
  const compactNumber = new Intl.NumberFormat('zh-CN');

  const state = {
    info: null,
    trees: [],
    current: null,
    activeDomain: 'physics',
    selections: { physics: null, society: null, engineering: null, events: null },
    learned: { physics: new Set(), society: new Set(), engineering: new Set(), events: new Set() },
    focusDomain: null,
    cameras: {},
    variantVisible: true,
    query: '',
    dirty: false,
    views: {},
    saving: false,
    saveTimer: null,
    splashStopped: false,
    splashAnim: null,
  };

  function nodeName(node) {
    return node && node.name ? node.name : '未知科技';
  }

  function categoryOf(node) {
    return catMeta[node.category] || { name: '其他', color: '#9aa3b2' };
  }

  function tierLabel(node) {
    if (node.tier === null || node.tier === undefined) return '—';
    return 'T' + node.tier;
  }

  function nextNodesOf(node) {
    return (node && nextMap.get(node.key)) || [];
  }

  function prevNodesOf(node) {
    return (node && prevMap.get(node.key)) || [];
  }

  function learnedSetOf(domain) {
    if (!state.learned[domain]) state.learned[domain] = new Set();
    return state.learned[domain];
  }

  function isLearned(node) {
    return Boolean(node && learnedSetOf(node.domain).has(node.id));
  }

  function canLearn(node) {
    if (!node) return { ok: false, reason: '请选择一个科技' };
    if (isLearned(node)) return { ok: true, reason: '该科技已学习' };
    return { ok: true, reason: '可直接勾选已学习；前置关系仅用于路线展示' };
  }

  function canUnlearn(node) {
    if (!node) return { ok: false, reason: '请选择一个科技' };
    const blocked = [];
    const seen = new Set([node.key]);
    const queue = nextNodesOf(node).slice();
    while (queue.length) {
      const n = queue.shift();
      if (!n || seen.has(n.key) || n.variant) continue;
      seen.add(n.key);
      if (isLearned(n)) blocked.push(n);
      queue.push(...nextNodesOf(n));
    }
    if (!blocked.length) return { ok: true, reason: '没有已学习的后置科技，可以取消' };
    return {
      ok: false,
      reason: '需先取消已学习的后置科技：' + blocked.slice(0, 3).map((n) => n.name).join(' / ') + (blocked.length > 3 ? ' 等' : ''),
    };
  }

  function selectedNodes() {
    return DOMAIN_ORDER.map((id) => state.selections[id]).filter(Boolean).map((key) => nodeByKey.get(key)).filter(Boolean);
  }

  function totalSelectedRoutes() {
    let count = 0;
    for (const node of selectedNodes()) count += nextNodesOf(node).length;
    return count;
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(iso) {
    if (!iso) return '未知';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '未知';
    const now = Date.now();
    const diff = Math.max(0, now - d.getTime());
    if (diff < 60 * 1000) return '刚刚';
    if (diff < 60 * 60 * 1000) return Math.floor(diff / 60000) + ' 分钟前';
    if (diff < 24 * 60 * 60 * 1000) return Math.floor(diff / 3600000) + ' 小时前';
    return `${d.getMonth() + 1}月${d.getDate()}日`;
  }

  function toast(message, type = '') {
    const stack = $('#toastStack');
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity .25s ease, transform .25s ease';
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      setTimeout(() => el.remove(), 280);
    }, 2800);
  }

  function iconHtml(node, sizeClass = '') {
    if (node.icon) return `<img class="${sizeClass}" src="${node.icon}" alt="">`;
    return `<span class="icon-fallback ${sizeClass}">◇</span>`;
  }

  // ---------------------------------------------------------------------------
  // Splash star field
  // ---------------------------------------------------------------------------
  function initSplashStars() {
    const canvas = $('#splashStars');
    const ctx = canvas.getContext('2d');
    let stars = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = true;
    let start = performance.now();

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const seedRand = (() => {
        let s = 1337;
        return () => (s = (s * 16807) % 2147483647) / 2147483647;
      })();
      stars = Array.from({ length: Math.round((w * h) / 6200) }, () => ({
        x: seedRand() * w,
        y: seedRand() * h,
        r: seedRand() < .82 ? seedRand() * 1.1 + .2 : seedRand() * 2.1 + .8,
        a: seedRand() * .55 + .12,
        p: seedRand() * Math.PI * 2,
        s: seedRand() * .0007 + .00015,
        gold: seedRand() < .12,
      }));
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const twinkle = .55 + .45 * Math.sin(t * s.s + s.p);
        ctx.globalAlpha = s.a * twinkle;
        ctx.fillStyle = s.gold ? '#e3c58a' : '#dce7f3';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1.6) {
          ctx.globalAlpha = s.a * twinkle * .3;
          ctx.fillRect(s.x - 4, s.y - .35, 8, .7);
          ctx.fillRect(s.x - .35, s.y - 4, .7, 8);
        }
      }
      ctx.globalAlpha = 1;
      if (running) raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    raf = requestAnimationFrame(draw);
    return {
      pause() {
        running = false;
        cancelAnimationFrame(raf);
      },
      resume() {
        if (running) return;
        running = true;
        raf = requestAnimationFrame(draw);
      },
      stop() {
        running = false;
        state.splashStopped = true;
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', resize);
      },
    };
  }

  // ---------------------------------------------------------------------------
  // Canvas tech view
  // ---------------------------------------------------------------------------
  class TreeView {
    constructor(domain, mount) {
      this.domain = domain;
      this.meta = domainById.get(domain.id);
      this.el = mount;
      this.nodes = nodesByDomain.get(domain.id);
      this.baseNodes = this.nodes.filter((n) => !n.variant);
      this.variantNodes = this.nodes.filter((n) => n.variant);
      this.edges = edgeByDomain.get(domain.id);
      this.camera = { cx: 0, cy: 0, scale: .1 };
      this.hasCamera = false;
      this.hasFit = false;
      this.viewW = 1;
      this.viewH = 1;
      this.dpr = 1;
      this.hoverKey = null;
      this.selectedKey = null;
      this.learnedKeys = new Set();
      this.nextKeys = new Set();
      this.prevKeys = new Set();
      this.prevEdges = [];
      this.edgeLane = new Map();
      this.query = '';
      this.cardRects = [];
      this.variantVisible = true;
      this.raf = 0;
      this.needsFrame = false;
      this.animation = null;
      this.drag = null;
      this.suppressClick = false;
      this.tierXs = this.computeTierXs();
      this.bounds = domain.stats.bounds;
      this.assignEdgeLanes();
      this.build();
      this.bind();
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.wrap);
    }

    build() {
      const domain = this.meta;
      const stats = domain.stats;
      const topCats = Object.entries(stats.categories)
        .filter(([k]) => k !== 'variant')
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([k]) => catMeta[k] || { name: k, color: '#99a' });
      this.el.style.setProperty('--accent', domain.color);
      this.el.innerHTML = `
        <div class="canvas-wrap">
          <canvas></canvas>
          <div class="canvas-vignette"></div>
          <div class="canvas-hint"><div class="hint-ring"></div><span>拖动 · 缩放 · 点击科技</span></div>
        </div>
        <footer class="panel-foot">
          <div class="panel-legend">
            <span class="cat-dot" style="background:#4488ff"></span><span>同领域</span>
            <span class="cat-dot" style="background:#ff4444;margin-left:5px"></span><span>跨领域</span>
            <span class="cat-dot" style="background:#ffaa44;margin-left:5px"></span><span>可选</span>
            <span class="cat-dot" style="background:#ffdd44;margin-left:5px"></span><span>已学习</span>
          </div>
          <div class="panel-selection empty"><span class="pulse"></span><span>未选择科技</span></div>
          <div class="zoom-cluster">
            <span class="zoom-label">${Math.round(this.camera.scale * 100)}%</span>
            <button class="zoom-btn" data-action="zoom-out" title="缩小"><svg><use href="#i-minus"></use></svg></button>
            <button class="zoom-btn" data-action="zoom-in" title="放大"><svg><use href="#i-plus"></use></svg></button>
          </div>
        </footer>`;
      this.panel = this.el;
      this.wrap = $('.canvas-wrap', this.el);
      this.canvas = $('canvas', this.el);
      this.ctx = this.canvas.getContext('2d');
      this.selectionEl = $('.panel-selection', this.el);
      this.zoomLabel = $('.zoom-label', this.el);
    }

    computeTierXs() {
      const buckets = new Map();
      for (const node of this.baseNodes) {
        if (node.tier === null || node.tier === undefined) continue;
        if (!buckets.has(node.tier)) buckets.set(node.tier, []);
        buckets.get(node.tier).push(node.x);
      }
      const out = [];
      for (const [tier, vals] of buckets) {
        vals.sort((a, b) => a - b);
        out.push({ tier, x: vals[Math.floor(vals.length / 2)] });
      }
      return out.sort((a, b) => a.tier - b.tier);
    }

    columnIndexOf(x) {
      let best = 0;
      let distance = Infinity;
      for (let i = 0; i < this.tierXs.length; i++) {
        const d = Math.abs(this.tierXs[i].x - x);
        if (d < distance) { distance = d; best = i; }
      }
      return best;
    }

    assignEdgeLanes() {
      const groups = new Map();
      for (const edge of this.edges) {
        if (edge.from.variant || edge.to.variant) continue;
        const key = this.columnIndexOf(edge.from.x);
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(edge);
      }
      for (const list of groups.values()) {
        list.sort((a, b) => {
          const ca = this.columnIndexOf(a.to.x);
          const cb = this.columnIndexOf(b.to.x);
          if (ca !== cb) return ca - cb;
          return (a.from.y + a.to.y) - (b.from.y + b.to.y);
        });
        const count = list.length;
        list.forEach((edge, index) => {
          edge.lane = count <= 1 ? 0 : (index / (count - 1) - .5);
          this.edgeLane.set(edge.from.key + '>' + edge.to.key, edge.lane);
        });
      }
    }

    addRoute(path, a, b, lane = 0) {
      const p1 = this.worldToScreen(a.x, a.y);
      const p2 = this.worldToScreen(b.x, b.y);
      const dx = p2.x - p1.x;
      path.moveTo(p1.x, p1.y);
      if (Math.abs(dx) < 18) {
        path.lineTo(p1.x, p2.y);
        path.lineTo(p2.x, p2.y);
        return;
      }
      const laneX = p1.x + dx * (.5 + (lane || 0) * .54);
      const port1 = p1.y + (lane || 0) * 56;
      const port2 = p2.y + (lane || 0) * 56;
      path.lineTo(p1.x, port1);
      path.lineTo(laneX, port1);
      path.lineTo(laneX, port2);
      path.lineTo(p2.x, port2);
      path.lineTo(p2.x, p2.y);
    }

    bind() {
      this.canvas.addEventListener('pointerdown', (e) => this.onPointerDown(e));
      this.canvas.addEventListener('pointermove', (e) => this.onPointerMove(e));
      this.canvas.addEventListener('pointerup', (e) => this.onPointerUp(e));
      this.canvas.addEventListener('pointercancel', () => this.cancelDrag());
      this.canvas.addEventListener('pointerleave', () => {
        if (!this.drag) {
          this.hoverKey = null;
          hideTooltip();
          this.requestRender();
        }
      });
      this.canvas.addEventListener('wheel', (e) => this.onWheel(e), { passive: false });
      this.canvas.addEventListener('dblclick', (e) => this.onDoubleClick(e));
      this.el.addEventListener('mouseenter', () => {
        if (state.views) {
          Object.values(state.views).forEach((v) => v.el.classList.toggle('focused', v === this));
        }
      });
      this.el.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const action = btn.dataset.action;
        if (action === 'fit') this.fit(true);
        if (action === 'zoom-in') this.zoomAtCenter(1.25);
        if (action === 'zoom-out') this.zoomAtCenter(.8);
        if (action === 'focus') {
          const node = this.selectedKey ? nodeByKey.get(this.selectedKey) : null;
          if (node) this.focusRoute(node);
          else toast('先在' + this.meta.name + '中选择一个科技');
        }
        if (action === 'variants') {
          state.variantVisible = !state.variantVisible;
          for (const v of Object.values(state.views)) v.setVariantVisible(state.variantVisible);
          if (!state.variantVisible) {
            for (const d of DOMAIN_ORDER) {
              const selected = state.selections[d] ? nodeByKey.get(state.selections[d]) : null;
              if (selected && selected.variant) selectNode(null, { domain: d, silent: true });
            }
          }
          toast(state.variantVisible ? '已显示替换科技' : '已隐藏替换科技');
          markDirty();
        }
      });
    }

    resize() {
      if (!this.wrap) return;
      const w = this.wrap.clientWidth;
      const h = this.wrap.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const changed = w !== this.viewW || h !== this.viewH;
      const pixelW = Math.max(1, Math.round(w * dpr));
      const pixelH = Math.max(1, Math.round(h * dpr));
      this.viewW = w;
      this.viewH = h;
      this.dpr = dpr;
      if (this.canvas.width !== pixelW || this.canvas.height !== pixelH) {
        this.canvas.width = pixelW;
        this.canvas.height = pixelH;
      }
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!this.hasFit || !this.hasCamera) this.fitReadable(false);
      else if (changed) this.render();
    }

    setCameraFromSaved(camera) {
      if (!camera || !Number.isFinite(camera.cx) || !Number.isFinite(camera.scale)) return;
      if (this.animation) { cancelAnimationFrame(this.animation.raf); this.animation = null; }
      this.camera = { cx: camera.cx, cy: camera.cy, scale: clamp(camera.scale, .012, 2.4) };
      this.hasCamera = true;
      this.hasFit = true;
      this.wrap.classList.add('panned');
      this.el.classList.add('panned');
      this.render();
    }

    getCamera() {
      return {
        cx: Math.round(this.camera.cx * 10) / 10,
        cy: Math.round(this.camera.cy * 10) / 10,
        scale: Math.round(this.camera.scale * 10000) / 10000,
      };
    }

    fit(animate = false) {
      const b = this.bounds;
      if (!this.viewW || !this.viewH || this.viewW < 40 || this.viewH < 40) return;
      if (this.animation) { cancelAnimationFrame(this.animation.raf); this.animation = null; }
      const pad = 18;
      const sx = (this.viewW - pad * 2) / Math.max(1, b.maxX - b.minX);
      const sy = (this.viewH - pad * 2) / Math.max(1, b.maxY - b.minY);
      const scale = clamp(Math.min(sx, sy), .012, 1.1);
      const target = { cx: (b.minX + b.maxX) / 2, cy: (b.minY + b.maxY) / 2, scale };
      this.hasCamera = true;
      this.hasFit = true;
      this.wrap.classList.remove('panned');
      this.el.classList.remove('panned');
      if (animate) this.animateTo(target);
      else { this.camera = target; this.updateZoomLabel(); this.render(); }
    }

    fitReadable(animate = false) {
      const b = this.bounds;
      if (!this.viewW || !this.viewH || this.viewW < 40 || this.viewH < 40) return;
      if (this.animation) { cancelAnimationFrame(this.animation.raf); this.animation = null; }
      const scale = clamp((this.viewW - 140) / Math.max(1, b.maxX - b.minX), .09, .42);
      const visibleWorldH = (this.viewH - 40) / scale;
      const target = {
        cx: (b.minX + b.maxX) / 2,
        cy: Math.min(b.maxY - visibleWorldH / 2, b.minY + visibleWorldH / 2 - 46 / scale),
        scale,
      };
      this.hasCamera = true;
      this.hasFit = true;
      this.wrap.classList.remove('panned');
      this.el.classList.remove('panned');
      if (animate) this.animateTo(target);
      else { this.camera = target; this.updateZoomLabel(); this.render(); }
    }

    focusNode(node, targetScale = .78, animate = true) {
      const s = clamp(targetScale, .08, 1.4);
      const target = { cx: node.x, cy: node.y, scale: s };
      this.wrap.classList.add('panned');
      this.el.classList.add('panned');
      if (animate) this.animateTo(target);
      else { this.camera = target; this.updateZoomLabel(); this.render(); }
    }

    focusRoute(node, maxScale = .72) {
      const targets = nextNodesOf(node);
      const points = [node].concat(targets);
      if (points.length < 2) {
        this.focusNode(node, .78);
        return;
      }
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const p of points) {
        minX = Math.min(minX, p.x);
        maxX = Math.max(maxX, p.x);
        minY = Math.min(minY, p.y);
        maxY = Math.max(maxY, p.y);
      }
      const sx = (this.viewW - 54) / Math.max(680, (maxX - minX) + 520);
      const sy = (this.viewH - 64) / Math.max(500, (maxY - minY) + 320);
      const scale = clamp(Math.min(sx, sy, maxScale), .11, maxScale);
      const target = {
        cx: (minX + maxX) / 2,
        cy: (minY + maxY) / 2,
        scale,
      };
      this.wrap.classList.add('panned');
      this.el.classList.add('panned');
      this.animateTo(target);
    }

    animateTo(target) {
      if (this.animation) cancelAnimationFrame(this.animation.raf);
      const start = { ...this.camera };
      const t0 = performance.now();
      const duration = 430;
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / duration);
        const e = 1 - Math.pow(1 - p, 3);
        this.camera.cx = lerp(start.cx, target.cx, e);
        this.camera.cy = lerp(start.cy, target.cy, e);
        this.camera.scale = lerp(start.scale, target.scale, e);
        this.updateZoomLabel();
        this.render();
        if (p < 1) this.animation = requestAnimationFrame(tick);
        else { this.animation = null; this.hasCamera = true; }
      };
      this.animation = requestAnimationFrame(tick);
    }

    zoomAtCenter(factor) {
      this.zoomAt(this.viewW / 2, this.viewH / 2, factor);
    }

    zoomAt(px, py, factor) {
      const world = this.screenToWorld(px, py);
      const scale = clamp(this.camera.scale * factor, .014, 2.2);
      this.camera.scale = scale;
      this.camera.cx = world.x - (px - this.viewW / 2) / scale;
      this.camera.cy = world.y - (py - this.viewH / 2) / scale;
      this.wrap.classList.add('panned');
      this.updateZoomLabel();
      this.render();
      markDirty();
    }

    updateZoomLabel() {
      if (this.zoomLabel) this.zoomLabel.textContent = Math.round(this.camera.scale * 100) + '%';
    }

    worldToScreen(x, y) {
      return {
        x: (x - this.camera.cx) * this.camera.scale + this.viewW / 2,
        y: (y - this.camera.cy) * this.camera.scale + this.viewH / 2,
      };
    }

    screenToWorld(x, y) {
      return {
        x: (x - this.viewW / 2) / this.camera.scale + this.camera.cx,
        y: (y - this.viewH / 2) / this.camera.scale + this.camera.cy,
      };
    }

    setSelected(key) {
      this.selectedKey = key || null;
      const node = key ? nodeByKey.get(key) : null;
      const next = nextNodesOf(node);
      this.nextKeys = new Set(next.map((n) => n.key));
      this.prevEdges = key ? this.edges.filter((edge) => edge.to.key === key) : [];
      this.prevKeys = new Set(this.prevEdges.map((edge) => edge.from.key));
      this.updateSelectionLabel();
      this.requestRender(true);
    }

    setLearned(set) {
      this.learnedKeys = set || new Set();
      this.updateSelectionLabel();
      this.requestRender();
    }

    setQuery(query) {
      this.query = (query || '').trim().toLowerCase();
      this.requestRender();
    }

    setVariantVisible(visible) {
      this.variantVisible = visible;
      this.requestRender();
    }

    updateSelectionLabel() {
      if (!this.selectionEl) return;
      const node = this.selectedKey ? nodeByKey.get(this.selectedKey) : null;
      if (!node) {
        this.selectionEl.className = 'panel-selection empty';
        this.selectionEl.innerHTML = '<span class="pulse"></span><span>未选择科技</span>';
        return;
      }
      const next = nextNodesOf(node).length;
      const learned = this.learnedKeys.has(node.id);
      this.selectionEl.className = 'panel-selection';
      this.selectionEl.innerHTML = `<span class="pulse"></span><span>${escapeHtml(node.name)}</span><span style="color:#7a705f">/</span><span>${next} 条下一级</span><span style="color:#7a705f">/</span><span style="color:${learned ? '#d8b56c' : '#5f5a63'}">${learned ? '已学习' : '未学习'}</span>`;
    }

    onPointerDown(e) {
      if (e.button !== 0) return;
      this.canvas.setPointerCapture(e.pointerId);
      this.drag = { x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY, moved: false, pointerId: e.pointerId };
      this.suppressClick = false;
      if (this.animation) { cancelAnimationFrame(this.animation.raf); this.animation = null; }
    }

    onPointerMove(e) {
      if (this.drag) {
        const dx = e.clientX - this.drag.x;
        const dy = e.clientY - this.drag.y;
        if (!this.drag.moved && Math.hypot(e.clientX - this.drag.startX, e.clientY - this.drag.startY) > 4) {
          this.drag.moved = true;
          this.wrap.classList.add('dragging');
          this.hoverKey = null;
          hideTooltip();
        }
        if (this.drag.moved) {
          this.camera.cx -= dx / this.camera.scale;
          this.camera.cy -= dy / this.camera.scale;
          this.drag.x = e.clientX;
          this.drag.y = e.clientY;
          this.wrap.classList.add('panned');
          this.render();
        }
        return;
      }
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const hit = this.hitTest(x, y);
      const key = hit ? hit.node.key : null;
      if (key !== this.hoverKey) {
        this.hoverKey = key;
        this.canvas.style.cursor = key ? 'pointer' : 'grab';
        this.requestRender();
        if (hit) showTooltip(hit.node, e.clientX, e.clientY);
        else hideTooltip();
      } else if (hit) {
        moveTooltip(e.clientX, e.clientY);
      }
    }

    onPointerUp(e) {
      if (!this.drag) return;
      const wasMoved = this.drag.moved;
      try { this.canvas.releasePointerCapture(this.drag.pointerId); } catch (err) { /* noop */ }
      this.drag = null;
      this.wrap.classList.remove('dragging');
      if (wasMoved) {
        markDirty();
        return;
      }
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const hit = this.hitTest(x, y);
      if (hit) {
        const node = hit.node;
        const already = state.selections[this.domain.id] === node.key;
        selectNode(node, { toggle: already, zoom: true });
      } else {
        if (state.selections[this.domain.id]) {
          selectNode(null, { domain: this.domain.id });
        }
      }
    }

    cancelDrag() {
      this.drag = null;
      this.wrap.classList.remove('dragging');
    }

    onWheel(e) {
      e.preventDefault();
      if (!this.viewW) return;
      const rect = this.canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const intensity = e.deltaMode === 1 ? 18 : 1;
      const factor = Math.exp(-e.deltaY * intensity * .0016);
      this.zoomAt(px, py, factor);
    }

    onDoubleClick(e) {
      const rect = this.canvas.getBoundingClientRect();
      const hit = this.hitTest(e.clientX - rect.left, e.clientY - rect.top);
      if (hit) {
        selectNode(hit.node, { zoom: true });
      } else {
        this.fit(true);
      }
    }

    hitTest(x, y) {
      for (let i = this.cardRects.length - 1; i >= 0; i--) {
        const r = this.cardRects[i];
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r;
      }
      return null;
    }

    requestRender(continuous = false) {
      if (this.raf) return;
      this.raf = requestAnimationFrame(() => {
        this.raf = 0;
        this.render();
        if (continuous && this.selectedKey) this.requestRender(true);
      });
    }

    draw() { this.render(); }

    render() {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const w = this.viewW;
      const h = this.viewH;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      this.cardRects = [];
      this.drawTierGuides(ctx, w, h);
      const visible = {
        minX: this.camera.cx - w / 2 / this.camera.scale,
        maxX: this.camera.cx + w / 2 / this.camera.scale,
        minY: this.camera.cy - h / 2 / this.camera.scale,
        maxY: this.camera.cy + h / 2 / this.camera.scale,
      };
      this.drawEdges(ctx, visible);
      this.drawNodes(ctx, w, h, visible);
      if (this.selectedKey) this.drawHighlightPaths(ctx);
    }

    drawTierGuides(ctx, w, h) {
      const scale = this.camera.scale;
      const xs = this.tierXs;
      if (!xs.length) return;
      ctx.save();
      for (let i = 0; i < xs.length; i++) {
        const p = this.worldToScreen(xs[i].x, this.bounds.minY);
        if (p.x < -30 || p.x > w + 30) continue;
        if (i % 2 === 0) {
          const nextP = i + 1 < xs.length ? this.worldToScreen(xs[i + 1].x, this.bounds.minY) : null;
          const right = nextP ? Math.min(w, nextP.x) : w;
          const left = Math.max(0, p.x);
          if (right > left) {
            ctx.fillStyle = 'rgba(255,255,255,.012)';
            ctx.fillRect(left, 0, right - left, h);
          }
        }
        ctx.strokeStyle = 'rgba(199,178,132,.075)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 7]);
        ctx.beginPath();
        ctx.moveTo(Math.round(p.x) + .5, 0);
        ctx.lineTo(Math.round(p.x) + .5, h);
        ctx.stroke();
        ctx.setLineDash([]);
        if (scale > .018) {
          ctx.fillStyle = 'rgba(183,160,112,.27)';
          ctx.font = '7px "Bahnschrift","Segoe UI",sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(TIER_LABEL[xs[i].tier] || ('T' + xs[i].tier), p.x + 6, 14);
        }
      }
      ctx.restore();
    }

    drawEdges(ctx, visible) {
      const scale = this.camera.scale;
      const learnedPath = new Path2D();
      const groups = new Map();
      for (const edge of this.edges) {
        const a = edge.from;
        const b = edge.to;
        if (a.variant || b.variant) continue;
        if (a.x < visible.minX - 700 || a.x > visible.maxX + 700) {
          if (b.x < visible.minX - 700 || b.x > visible.maxX + 700) continue;
        }
        const p1 = this.worldToScreen(a.x, a.y);
        const p2 = this.worldToScreen(b.x, b.y);
        const dy = p2.y - p1.y;
        if (p1.x < -90 && p2.x < -90) continue;
        if (p1.x > this.viewW + 90 && p2.x > this.viewW + 90) continue;
        if (Math.abs(dy) > this.viewH * 2.4 && Math.abs(p2.x - p1.x) < 4) continue;
        if (this.learnedKeys.has(a.id) && this.learnedKeys.has(b.id)) {
          this.addRoute(learnedPath, a, b, edge.lane);
          continue;
        }
        const key = (edge.color || '#4488ff') + '|' + (edge.dash || '');
        if (!groups.has(key)) {
          groups.set(key, { path: new Path2D(), color: edge.color || '#4488ff', dash: edge.dash || '' });
        }
        this.addRoute(groups.get(key).path, a, b, edge.lane);
      }

      ctx.save();
      ctx.lineJoin = 'miter';
      for (const group of groups.values()) {
        const dash = group.dash ? group.dash.split(/\s+/).map(Number) : [];
        ctx.setLineDash(dash);
        ctx.strokeStyle = colorAlpha(group.color, .13);
        ctx.lineWidth = clamp(scale * 4.6, 2.2, 4.8);
        ctx.stroke(group.path);
        ctx.strokeStyle = colorAlpha(group.color, .9);
        ctx.lineWidth = clamp(scale * 1.7, .8, 1.55);
        ctx.stroke(group.path);
      }
      ctx.setLineDash([]);

      if (this.learnedKeys.size) {
        ctx.strokeStyle = 'rgba(255,221,68,.22)';
        ctx.lineWidth = 5;
        ctx.shadowColor = 'rgba(255,221,68,.35)';
        ctx.shadowBlur = 8;
        ctx.stroke(learnedPath);
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#ffdd44';
        ctx.lineWidth = clamp(scale * 2.6, 1.7, 2.3);
        ctx.stroke(learnedPath);
      }
      ctx.restore();
    }

    drawNodes(ctx, w, h, visible) {
      const scale = this.camera.scale;
      const query = this.query;
      const allNodes = this.variantVisible ? this.nodes : this.baseNodes;
      const selectedKey = this.selectedKey;
      const selectedNode = selectedKey ? nodeByKey.get(selectedKey) : null;
      const selectedLearned = Boolean(selectedNode && this.learnedKeys.has(selectedNode.id));
      const nextKeys = this.nextKeys;
      const prevKeys = this.prevKeys;
      const hoverKey = this.hoverKey;

      for (const node of allNodes) {
        if (!node.variant && (node.x < visible.minX - 500 || node.x > visible.maxX + 500 || node.y < visible.minY - 500 || node.y > visible.maxY + 500)) {
          continue;
        }
        const p = this.worldToScreen(node.x, node.y);
        if (p.x < -200 || p.x > w + 200 || p.y < -120 || p.y > h + 120) continue;
        const cat = categoryOf(node);
        const isSelected = node.key === selectedKey;
        const isLearned = this.learnedKeys.has(node.id);
        const isLearnedPair = Boolean(selectedLearned && isLearned);
        const isNext = nextKeys.has(node.key) && !isLearnedPair;
        const isPrev = prevKeys.has(node.key) && !isLearnedPair;
        const isHover = node.key === hoverKey;
        const matches = query && node.name.toLowerCase().includes(query);
        let alpha = 1;
        if (query && !matches) alpha = .16;
        if (node.variant && !this.variantVisible) continue;
        this.drawNode(ctx, node, cat, p, scale, { isSelected, isNext, isPrev, isLearned, isHover, alpha, matches });
      }
    }

    drawNode(ctx, node, cat, p, scale, flags) {
      const { isSelected, isNext, isPrev, isLearned, isHover, alpha, matches } = flags;
      if (node.variant) {
        this.drawVariantNode(ctx, node, cat, p, scale, flags);
        return;
      }
      ctx.save();
      ctx.globalAlpha = alpha;

      if (scale < .085) {
        const tiny = scale < .05;
        const radius = node.rare ? (tiny ? 1.7 : 2.4) : (tiny ? 1.25 : 1.8);
        if (isPrev) {
          ctx.strokeStyle = 'rgba(232,242,255,.9)';
          ctx.lineWidth = 1.3;
          ctx.shadowColor = 'rgba(232,242,255,.7)';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 7.4, 0, Math.PI * 2);
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
        if (isLearned) {
          ctx.strokeStyle = 'rgba(255,209,92,.9)';
          ctx.lineWidth = 1.2;
          ctx.shadowColor = 'rgba(255,209,92,.45)';
          ctx.shadowBlur = 7;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 6.2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
        if (isSelected) {
          ctx.shadowColor = 'rgba(255,246,216,.95)';
          ctx.shadowBlur = 14;
          ctx.fillStyle = '#fff6d8';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = 'rgba(255,255,255,.8)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 8.5, 0, Math.PI * 2);
          ctx.stroke();
        } else if (isNext) {
          ctx.shadowColor = 'rgba(232,242,255,.85)';
          ctx.shadowBlur = 11;
          ctx.fillStyle = '#eef4ff';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = 'rgba(232,242,255,.55)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 6.4, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = matches ? '#f7e5b0' : (isLearned ? '#e8c46a' : cat.color);
          ctx.globalAlpha = alpha * (isHover ? 1 : .9);
          ctx.beginPath();
          if (tiny) ctx.roundRect(p.x - radius, p.y - radius, radius * 2, radius * 2, radius);
          else ctx.roundRect(p.x - radius, p.y - radius * 2, radius * 2, radius * 4, 2);
          ctx.fill();
          if (node.tier === 5) {
            ctx.globalAlpha = alpha * .55;
            ctx.strokeStyle = cat.color;
            ctx.lineWidth = .7;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 5.2, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        this.cardRects.push({ x: p.x - 5, y: p.y - 5, w: 10, h: 10, node });
        ctx.restore();
        return;
      }

      if (scale < .5) {
        const w = 126;
        const h = 26;
        const x = p.x - w / 2;
        const y = p.y - h / 2;
        ctx.fillStyle = isSelected ? 'rgba(35,32,24,.98)' : (isHover ? 'rgba(23,24,34,.98)' : 'rgba(14,15,22,.94)');
        ctx.strokeStyle = isSelected ? '#fff4cf' : (isNext ? 'rgba(232,242,255,.82)' : (isHover ? 'rgba(255,255,255,.55)' : cat.color + 'aa'));
        ctx.lineWidth = isSelected || isNext ? 1.4 : .7;
        if (isSelected || isNext) {
          ctx.shadowColor = isSelected ? 'rgba(255,246,216,.65)' : 'rgba(232,242,255,.35)';
          ctx.shadowBlur = 8;
        }
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, 2);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
        if (isLearned) {
          ctx.strokeStyle = '#d8b56c';
          ctx.lineWidth = 1.3;
          ctx.strokeRect(x - 2.5, y - 2.5, w + 5, h + 5);
        }
        if (isPrev) {
          ctx.strokeStyle = 'rgba(232,242,255,.85)';
          ctx.lineWidth = 1.3;
          ctx.strokeRect(x - 4.5, y - 4.5, w + 9, h + 9);
        }
        ctx.fillStyle = isLearned ? '#e4bf67' : cat.color;
        ctx.fillRect(x, y, 2, h);
        if (matches) {
          ctx.strokeStyle = 'rgba(255,245,214,.8)';
          ctx.lineWidth = 1;
          ctx.strokeRect(x - 4, y - 4, w + 8, h + 8);
        }
        ctx.fillStyle = isSelected ? '#fff0c2' : (isLearned ? '#eed49a' : '#ded7c9');
        ctx.font = '11px "Microsoft YaHei UI","Microsoft YaHei",sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        const label = trimText(ctx, node.name, w - (isLearned ? 23 : 15));
        ctx.fillText(label, x + 7, p.y - 4.5);
        ctx.fillStyle = isLearned ? '#b59a66' : '#7c7580';
        ctx.font = '7.8px "Bahnschrift","Segoe UI",sans-serif';
        ctx.fillText(trimText(ctx, `${tierLabel(node)} · ${cat.name}`, w - 14), x + 7, p.y + 6.5);
        if (isLearned) {
          ctx.fillStyle = '#d8b56c';
          ctx.fillRect(x + w - 10, y + 3, 6, 6);
          ctx.strokeStyle = '#17130b';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x + w - 9, y + 5.8); ctx.lineTo(x + w - 7.6, y + 7.2); ctx.lineTo(x + w - 4.5, y + 3.7);
          ctx.stroke();
        }
        if (isNext && !isSelected) {
          ctx.fillStyle = '#eef4ff';
          ctx.beginPath();
          ctx.moveTo(x + w, y);
          ctx.lineTo(x + w, y + 5);
          ctx.lineTo(x + w - 5, y);
          ctx.closePath();
          ctx.fill();
        }
        this.cardRects.push({ x, y, w, h, node });
        ctx.restore();
        return;
      }

      if (scale < .85) {
        const w = 172;
        const h = 40;
        const x = p.x - w / 2;
        const y = p.y - h / 2;
        this.drawCard(ctx, node, cat, x, y, w, h, { isSelected, isNext, isPrev, isLearned, isHover, icon: 24, titleFont: 11.6, subFont: 7.8, compact: true });
        this.cardRects.push({ x, y, w, h, node });
        ctx.restore();
        return;
      }

      const w = 232;
      const h = 62;
      const x = p.x - w / 2;
      const y = p.y - h / 2;
      this.drawCard(ctx, node, cat, x, y, w, h, { isSelected, isNext, isPrev, isLearned, isHover, icon: 36, titleFont: 13.4, subFont: 8.6, compact: false });
      this.cardRects.push({ x, y, w, h, node });
      ctx.restore();
    }

    drawCard(ctx, node, cat, x, y, w, h, opt) {
      const { isSelected, isNext, isPrev, isLearned, isHover, icon, titleFont, subFont, compact } = opt;
      const notch = 7;
      ctx.beginPath();
      ctx.moveTo(x + 3, y);
      ctx.lineTo(x + w - notch, y);
      ctx.lineTo(x + w, y + notch);
      ctx.lineTo(x + w, y + h - 3);
      ctx.lineTo(x + w - 3, y + h);
      ctx.lineTo(x + 3, y + h);
      ctx.lineTo(x, y + h - 3);
      ctx.lineTo(x, y + 3);
      ctx.closePath();
      const grad = ctx.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, isSelected ? 'rgba(45,39,27,.98)' : (isLearned ? 'rgba(35,30,20,.98)' : 'rgba(22,23,31,.97)'));
      grad.addColorStop(1, isSelected ? 'rgba(24,21,15,.98)' : (isLearned ? 'rgba(18,16,12,.98)' : 'rgba(11,12,18,.97)'));
      ctx.fillStyle = grad;
      ctx.fill();
      if (isSelected || isNext) {
        ctx.shadowColor = isSelected ? 'rgba(255,246,216,.55)' : 'rgba(232,242,255,.28)';
        ctx.shadowBlur = isSelected ? 14 : 8;
      }
      ctx.strokeStyle = isSelected ? '#fff4cf' : (isNext ? 'rgba(232,242,255,.82)' : (isHover ? 'rgba(255,255,255,.55)' : cat.color + '88'));
      ctx.lineWidth = isSelected || isNext ? 1.5 : .8;
      ctx.stroke();
      ctx.shadowBlur = 0;
      if (isLearned) {
        ctx.strokeStyle = '#d8b56c';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x - 2.5, y - 2.5, w + 5, h + 5);
      }
      if (isPrev) {
        ctx.strokeStyle = 'rgba(232,242,255,.9)';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(x - 5, y - 5, w + 10, h + 10);
      }
      ctx.fillStyle = isLearned ? '#e2bd68' : cat.color;
      ctx.fillRect(x + 1, y + 5, 2, h - 10);
      if (isNext && !isSelected) {
        ctx.fillStyle = 'rgba(232,242,255,.9)';
        ctx.beginPath();
        ctx.moveTo(x + w - 11, y);
        ctx.lineTo(x + w, y);
        ctx.lineTo(x + w, y + 11);
        ctx.closePath();
        ctx.fill();
      }
      if (node.rare) {
        ctx.strokeStyle = 'rgba(218,172,96,.75)';
        ctx.lineWidth = .8;
        ctx.strokeRect(x + 4.5, y + 3.5, w - 9, h - 7);
      }
      const iconX = x + 7;
      const iconY = y + (h - icon) / 2;
      ctx.fillStyle = '#07080c';
      ctx.fillRect(iconX, iconY, icon, icon);
      ctx.strokeStyle = isLearned ? 'rgba(216,181,108,.65)' : (isSelected ? 'rgba(255,246,216,.5)' : 'rgba(255,255,255,.13)');
      ctx.lineWidth = .7;
      ctx.strokeRect(iconX, iconY, icon, icon);
      const img = getIcon(node.icon);
      if (img && img.complete && img.naturalWidth) {
        ctx.drawImage(img, iconX + 1, iconY + 1, icon - 2, icon - 2);
      } else if (node.icon) {
        ctx.fillStyle = cat.color + '35';
        ctx.fillRect(iconX + 2, iconY + 2, icon - 4, icon - 4);
      }
      const textX = iconX + icon + 7;
      const textW = w - (textX - x) - 12;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isSelected ? '#fff0c2' : (isLearned ? '#eed49a' : '#ddd6c8');
      ctx.font = `500 ${titleFont}px "Microsoft YaHei UI","Microsoft YaHei",sans-serif`;
      const nameY = y + (compact ? 12 : 19);
      ctx.fillText(trimText(ctx, node.name, textW), textX, nameY);
      ctx.fillStyle = '#7d7580';
      ctx.font = `${subFont}px "Bahnschrift","Segoe UI",sans-serif`;
      const sub = compact
        ? `${tierLabel(node)}  ·  ${cat.name}`
        : `${tierLabel(node)}  ·  ${cat.name}${node.cost ? '  ·  ' + compactNumber.format(node.cost) : ''}`;
      ctx.fillText(trimText(ctx, sub, textW), textX, y + (compact ? 28 : 43));
      if (compact) {
        ctx.fillStyle = cat.color;
        ctx.globalAlpha = .7;
        ctx.font = '6px "Bahnschrift",sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(tierLabel(node), x + w - 5, y + h - 5);
        ctx.globalAlpha = 1;
      } else {
        ctx.fillStyle = '#635c50';
        ctx.font = '6px "Bahnschrift",sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(tierLabel(node), x + w - 7, y + h - 5);
      }
      if (isLearned) {
        const bx = x + w - (compact ? 11 : 15);
        const by = y + (compact ? 3 : 4);
        const bs = compact ? 6 : 8;
        ctx.fillStyle = '#d8b56c';
        ctx.fillRect(bx, by, bs, bs);
        ctx.strokeStyle = '#17130b';
        ctx.lineWidth = compact ? 1 : 1.2;
        ctx.beginPath();
        ctx.moveTo(bx + bs * .18, by + bs * .55);
        ctx.lineTo(bx + bs * .43, by + bs * .8);
        ctx.lineTo(bx + bs * .85, by + bs * .2);
        ctx.stroke();
      }
      if (isSelected) {
        ctx.strokeStyle = '#fff4cf';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x + w - 6, y + h - 12);
        ctx.lineTo(x + w - 6, y + h - 6);
        ctx.lineTo(x + w - 12, y + h - 6);
        ctx.stroke();
      }
    }

    drawVariantNode(ctx, node, cat, p, scale, flags) {
      const { isSelected, isNext, isPrev, isLearned, isHover } = flags;
      if (scale < .2) {
        ctx.save();
        ctx.globalAlpha = .3;
        ctx.fillStyle = cat.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }
      const w = scale < .55 ? 54 : 104;
      const h = scale < .55 ? 12 : 20;
      const x = p.x - w / 2;
      const y = p.y - h / 2;
      ctx.save();
      ctx.setLineDash([2, 2]);
      ctx.strokeStyle = isSelected ? '#fff4cf' : (isHover ? 'rgba(255,255,255,.45)' : 'rgba(160,157,176,.33)');
      ctx.lineWidth = .8;
      ctx.fillStyle = isLearned ? 'rgba(32,27,17,.9)' : 'rgba(15,16,23,.8)';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 2);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
      if (isLearned) {
        ctx.strokeStyle = '#d8b56c';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x - 2, y - 2, w + 4, h + 4);
      }
      if (isPrev) {
        ctx.strokeStyle = 'rgba(232,242,255,.85)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x - 4, y - 4, w + 8, h + 8);
      }
      ctx.fillStyle = isLearned ? '#e4c379' : '#8b8598';
      ctx.font = `${scale < .55 ? 6.5 : 8}px "Microsoft YaHei UI","Microsoft YaHei",sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(trimText(ctx, node.name, w - 8), p.x, p.y + .5);
      if (isLearned) {
        ctx.fillStyle = '#d8b56c';
        ctx.fillRect(x + w - 7, y - 2, 5, 5);
      }
      ctx.restore();
    }

    drawHighlightPaths(ctx) {
      const node = nodeByKey.get(this.selectedKey);
      if (!node) return;
      const isLearnedPair = (edge) => this.learnedKeys.has(edge.from.id) && this.learnedKeys.has(edge.to.id);
      const incoming = this.prevEdges.filter((edge) => !isLearnedPair(edge));
      const outgoing = this.edges.filter((edge) => edge.from.key === this.selectedKey && !isLearnedPair(edge));
      if (!incoming.length && !outgoing.length) return;
      const scale = this.camera.scale;
      const time = performance.now();
      const groups = new Map();
      for (const edge of incoming.concat(outgoing)) {
        const key = edge.color || '#4488ff';
        if (!groups.has(key)) groups.set(key, new Path2D());
        this.addRoute(groups.get(key), edge.from, edge.to, edge.lane);
      }
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const [color, path] of groups) {
        ctx.strokeStyle = colorAlpha(color, .18);
        ctx.lineWidth = 7;
        ctx.shadowColor = colorAlpha(color, .8);
        ctx.shadowBlur = 14;
        ctx.stroke(path);
        ctx.shadowBlur = 8;
        ctx.strokeStyle = color;
        ctx.lineWidth = clamp(scale * 2.8, 1.7, 2.6);
        ctx.stroke(path);
      }
      // A moving white dash makes the selection obvious without changing wiki colors.
      const moving = new Path2D();
      for (const edge of incoming.concat(outgoing)) this.addRoute(moving, edge.from, edge.to, edge.lane);
      ctx.strokeStyle = 'rgba(255,255,255,.62)';
      ctx.lineWidth = 1.1;
      ctx.setLineDash([6, 12]);
      ctx.lineDashOffset = -(time / 50) % 18;
      ctx.stroke(moving);
      ctx.setLineDash([]);

      // Pulsing endpoint rings use each connection's own wiki color.
      for (const edge of incoming) {
        const p = this.worldToScreen(edge.from.x, edge.from.y);
        const phase = (time / 850 + (edge.from.x + edge.from.y) * .001) % 1;
        ctx.beginPath();
        ctx.strokeStyle = colorAlpha(edge.color || '#4488ff', .6 * (1 - phase));
        ctx.lineWidth = 1.3;
        ctx.arc(p.x, p.y, 7 + phase * 9, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (const edge of outgoing) {
        const p = this.worldToScreen(edge.to.x, edge.to.y);
        const phase = (time / 900 + (edge.to.x + edge.to.y) * .001) % 1;
        ctx.beginPath();
        ctx.strokeStyle = colorAlpha(edge.color || '#4488ff', .5 * (1 - phase));
        ctx.lineWidth = 1.1;
        ctx.arc(p.x, p.y, 7 + phase * 9, 0, Math.PI * 2);
        ctx.stroke();
      }

      // If a prerequisite is outside the viewport, pin a label to the edge.
      if (incoming.length) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.font = '10px "Microsoft YaHei UI","Microsoft YaHei",sans-serif';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        const placed = [];
        for (const edge of incoming) {
          const p = this.worldToScreen(edge.from.x, edge.from.y);
          if (p.x >= 8 && p.x <= this.viewW - 8 && p.y >= 8 && p.y <= this.viewH - 8) continue;
          const label = '前置 · ' + edge.from.name;
          const tw = Math.min(this.viewW - 34, ctx.measureText(label).width + 18);
          let bx = clamp(p.x - tw / 2, 8, this.viewW - tw - 8);
          let by = clamp(p.y - 10, 8, this.viewH - 28);
          let guard = 0;
          while (guard < 8 && placed.some((r) => bx < r.x + r.w + 4 && bx + tw > r.x - 4 && by < r.y + 20 && by + 20 > r.y)) {
            by = clamp(by + 22, 8, this.viewH - 28);
            guard++;
          }
          placed.push({ x: bx, y: by, w: tw });
          ctx.fillStyle = 'rgba(12,14,22,.97)';
          ctx.strokeStyle = colorAlpha(edge.color || '#4488ff', .9);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(bx, by, tw, 21, 3);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = edge.color || '#4488ff';
          ctx.fillRect(bx, by, 3, 21);
          ctx.fillStyle = '#eef4ff';
          ctx.fillText(trimText(ctx, label, tw - 14), bx + 8, by + 11);
        }
      }
      ctx.restore();
    }
  }

  function trimText(ctx, text, maxWidth) {
    if (!text) return '';
    if (ctx.measureText(text).width <= maxWidth) return text;
    let value = text;
    while (value.length > 1 && ctx.measureText(value + '…').width > maxWidth) value = value.slice(0, -1);
    return value + '…';
  }

  function getIcon(src) {
    if (!src) return null;
    if (!iconCache.has(src)) {
      const img = new Image();
      img.onload = () => {
        for (const v of Object.values(state.views)) v.requestRender();
      };
      img.src = src;
      iconCache.set(src, img);
    }
    return iconCache.get(src);
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function colorAlpha(hex, alpha) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
    if (!m) return `rgba(68,136,255,${alpha})`;
    const n = parseInt(m[1], 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
  }

  // ---------------------------------------------------------------------------
  // Tooltip
  // ---------------------------------------------------------------------------
  function showTooltip(node, clientX, clientY) {
    const tip = $('#tooltip');
    const cat = categoryOf(node);
    const next = nextNodesOf(node).length;
    tip.innerHTML = `<div class="tt-name">${escapeHtml(node.name)}</div>
      <div class="tt-meta"><span>${escapeHtml(domainById.get(node.domain).name)}</span><span>${tierLabel(node)}</span><span style="color:${cat.color}">${escapeHtml(cat.name)}</span>${node.variant ? '<span>替换科技</span>' : ''}</div>
      <div class="tt-hint">${state.selections[node.domain] === node.key ? '已打开科技介绍' : '点击查看科技介绍'} · ${isLearned(node) ? '已学习' : '未学习'} · ${next} 条下一级路线</div>`;
    tip.classList.remove('hidden');
    moveTooltip(clientX, clientY);
  }

  function moveTooltip(clientX, clientY) {
    const tip = $('#tooltip');
    if (!tip || tip.classList.contains('hidden')) return;
    const pad = 14;
    const rect = tip.getBoundingClientRect();
    let left = clientX + pad;
    let top = clientY + pad;
    if (left + rect.width > window.innerWidth - 10) left = clientX - rect.width - pad;
    if (top + rect.height > window.innerHeight - 10) top = clientY - rect.height - pad;
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }

  function hideTooltip() {
    $('#tooltip').classList.add('hidden');
  }

  // ---------------------------------------------------------------------------
  // Selection, domain tabs, learned state and left dossier
  // ---------------------------------------------------------------------------
  function activeSelectedNode() {
    const key = state.selections[state.activeDomain];
    return key ? nodeByKey.get(key) : null;
  }

  function selectNode(node, options = {}) {
    const domain = node ? node.domain : (options.domain || state.activeDomain);
    if (!domain) return;
    if (!node || options.toggle) {
      state.selections[domain] = null;
      if (state.focusDomain === domain) state.focusDomain = null;
    } else {
      state.selections[domain] = node.key;
      state.focusDomain = domain;
      state.activeDomain = domain;
    }
    if (state.views[domain]) state.views[domain].setSelected(state.selections[domain]);
    if (node && options.zoom) {
      const view = state.views[domain];
      setTimeout(() => {
        if (!state.views[domain] || state.selections[domain] !== node.key) return;
        view.focusRoute(node);
      }, 340);
    }
    updateSelectionUI();
    markDirty();
    if (node && !options.silent) hideTooltip();
  }

  function clearSelection() {
    const d = state.activeDomain;
    state.selections[d] = null;
    if (state.focusDomain === d) state.focusDomain = null;
    if (state.views[d]) state.views[d].setSelected(null);
    updateSelectionUI();
    markDirty();
  }

  function updateSelectionUI() {
    const active = activeSelectedNode();
    const learned = learnedSetOf(state.activeDomain);
    const nextCount = active ? nextNodesOf(active).length : 0;
    const selectedText = active ? `${active.name} · ${nextCount} 条下一级` : '未选择科技';
    $('#globalSelectionState').textContent = selectedText;
    $('#globalRouteCount').textContent = `已学习 ${learned.size} 项`;
    renderTabs();
    if (active) openTechPanel(active);
    else closeTechPanel();
    for (const d of DOMAIN_ORDER) {
      const view = state.views[d];
      if (view) view.el.classList.toggle('has-selection', Boolean(state.selections[d]));
    }
  }

  function renderTabs() {
    const host = $('#domainTabs .domain-tab-list');
    if (!host) return;
    host.innerHTML = DOMAIN_ORDER.map((id, index) => {
      const d = domainById.get(id);
      const learned = learnedSetOf(id).size;
      const hasSelection = Boolean(state.selections[id]);
      return `<button class="domain-tab ${state.activeDomain === id ? 'active' : ''}" data-domain-tab="${id}" style="--tab-accent:${d.color}">
        <span class="domain-tab-top">
          <span class="domain-tab-no">0${index + 1}</span>
          <span class="domain-tab-name">${d.name}</span>
          <span class="domain-tab-en">${d.en}</span>
        </span>
        <span class="domain-tab-meta">
          <span>${compactNumber.format(d.stats.nodes)} 科技</span>
          <span>·</span>
          <span class="learned-num">已学 ${learned}</span>
          ${hasSelection ? '<i class="has-sel"></i>' : ''}
        </span>
      </button>`;
    }).join('');
  }

  function switchDomain(domain, options = {}) {
    if (!DOMAIN_ORDER.includes(domain)) return;
    if (!state.selections[domain]) closeTechPanel(true);
    state.activeDomain = domain;
    state.focusDomain = state.selections[domain] ? domain : state.focusDomain;
    for (const d of DOMAIN_ORDER) {
      const panel = $(`[data-domain="${d}"]`, $('#domainGrid'));
      if (panel) panel.classList.toggle('active', d === domain);
    }
    renderTabs();
    const view = state.views[domain];
    if (view) {
      requestAnimationFrame(() => {
        view.resize();
        if (options.focus && state.selections[domain]) {
          const node = nodeByKey.get(state.selections[domain]);
          if (node) setTimeout(() => view.focusRoute(node), 80);
        }
      });
    }
    updateSelectionUI();
    markDirty();
  }

  function openTechPanel(node) {
    const panel = $('#techPanel');
    if (!panel || !node) return;
    const cat = categoryOf(node);
    panel.style.setProperty('--tp-accent', cat.color);
    if (!panel.classList.contains('open')) {
      panel.classList.add('open');
      setTimeout(() => {
        const view = state.views[state.activeDomain];
        if (view) view.resize();
      }, 310);
    }
    renderTechPanel(node);
  }

  function closeTechPanel(immediate = false) {
    const panel = $('#techPanel');
    if (!panel) return;
    if (immediate) {
      panel.style.transition = 'none';
      panel.classList.remove('open');
      void panel.offsetWidth;
      panel.style.transition = '';
    } else {
      panel.classList.remove('open');
    }
  }

  function relationItem(n, direction) {
    const learned = isLearned(n);
    return `<button class="tp-rel-item" data-node-key="${escapeHtml(n.key)}">
      ${n.icon ? `<img src="${n.icon}" alt="">` : ''}
      <span class="ri-main"><strong>${escapeHtml(n.name)}</strong><small>${direction} · ${tierLabel(n)} · ${escapeHtml(categoryOf(n).name)}</small></span>
      <span class="ri-state ${learned ? 'learned' : ''}">${learned ? '已学习' : '未学习'}</span>
      <svg class="ri-arrow"><use href="#i-chevron"></use></svg>
    </button>`;
  }

  function renderTechPanel(node) {
    const panel = $('#techPanel');
    if (!panel || !node) return;
    const cat = categoryOf(node);
    const domain = domainById.get(node.domain);
    const prev = prevNodesOf(node).filter((n) => !n.variant);
    const next = nextNodesOf(node).filter((n) => !n.variant);
    const learned = isLearned(node);
    const gate = learned ? canUnlearn(node) : canLearn(node);
    const ruleClass = gate.ok ? 'ok' : 'blocked';
    const intro = learned
      ? `该科技已列入「${domain.name}」的学习进度。它与已学习的前置科技之间的连线已转为静态亮黄色。`
      : `${node.name} 位于「${domain.name}」的 ${tierLabel(node)} 层级，属于${cat.name}分支。学习后，它与已学习前置之间的连线会点亮为静态黄色。`;
    panel.innerHTML = `
      <div class="tech-panel-inner" style="--tp-accent:${cat.color}">
        <div class="tp-head">
          <div><div class="tp-kicker">TECH DOSSIER <span>科技介绍</span></div><h3>${learned ? '已学习科技' : '科技详情'}</h3></div>
          <button class="tp-close" data-tp-action="close" title="关闭并取消选择"><svg><use href="#i-close"></use></svg></button>
        </div>
        <div class="tp-hero">
          <div class="tp-icon">${node.icon ? `<img src="${node.icon}" alt="">` : ''}</div>
          <div class="tp-title-wrap">
            <div class="tp-domain">${domain.en} / ${escapeHtml(cat.name)}</div>
            <h4>${escapeHtml(node.name)}</h4>
            <div class="tp-badges">
              <span class="tp-badge">${tierLabel(node)}</span>
              <span class="tp-badge">${escapeHtml(domain.name)}</span>
              ${node.rare ? '<span class="tp-badge gold">稀有</span>' : ''}
              ${node.dangerous ? '<span class="tp-badge danger">危险</span>' : ''}
              ${node.variant ? '<span class="tp-badge">替换科技</span>' : ''}
              ${learned ? '<span class="tp-badge gold">已学习</span>' : ''}
            </div>
            <div class="tp-id">${escapeHtml(node.id)}</div>
          </div>
        </div>

        <div class="learn-block">
          <button class="learn-toggle ${learned ? 'checked' : ''}" data-tp-action="learn" ${gate.ok ? '' : 'disabled'} title="${escapeHtml(gate.reason)}">
            <span class="learn-box"><svg><use href="#i-check"></use></svg></span>
            <span class="learn-copy">
              <strong>${learned ? '已学习' : '标记为已学习'}</strong>
              <small>${learned ? '取消前需先取消所有已学习的后置科技' : '可直接勾选；前置关系仅用于路线展示'}</small>
            </span>
          </button>
          <div class="learn-rule ${ruleClass}">${escapeHtml(gate.reason)}</div>
        </div>

        <div class="tp-stats">
          <div class="tp-stat"><span>TIER</span><b>${tierLabel(node)}</b></div>
          <div class="tp-stat"><span>COST</span><b>${node.cost ? compactNumber.format(node.cost) : '—'}</b></div>
          <div class="tp-stat"><span>WEIGHT</span><b>${node.weight != null ? node.weight : '—'}</b></div>
        </div>

        <div class="tp-section">
          <div class="tp-section-head">OVERVIEW <b>概述</b></div>
          <p>${escapeHtml(intro)}</p>
        </div>

        <div class="tp-section">
          <div class="tp-section-head">PREREQUISITES <b>前置科技 · ${prev.length}</b></div>
          ${prev.length ? `<div class="tp-rel">${prev.map((n) => relationItem(n, '前置')).join('')}</div>` : '<div class="tp-empty">第一列起始科技，或数据中没有记录前置关系。</div>'}
        </div>

        <div class="tp-section">
          <div class="tp-section-head">NEXT TIER <b>下一级 · ${next.length}</b></div>
          ${next.length ? `<div class="tp-rel">${next.map((n) => relationItem(n, '后置')).join('')}</div>` : '<div class="tp-empty">这条路线没有后续科技。</div>'}
        </div>

        <div class="tp-bottom-actions">
          <button data-tp-action="locate"><svg><use href="#i-target"></use></svg>在图中定位</button>
          <button data-tp-action="close"><svg><use href="#i-close"></use></svg>取消选择</button>
        </div>
      </div>`;
    bindTechPanelEvents();
  }

  function bindTechPanelEvents() {
    const panel = $('#techPanel');
    if (!panel) return;
    $$('[data-node-key]', panel).forEach((el) => {
      el.addEventListener('click', () => {
        const node = nodeByKey.get(el.dataset.nodeKey);
        if (!node) return;
        if (node.domain !== state.activeDomain) switchDomain(node.domain);
        selectNode(node, { zoom: true, silent: true });
      });
    });
    $$('[data-tp-action]', panel).forEach((el) => {
      el.addEventListener('click', () => {
        const action = el.dataset.tpAction;
        const node = activeSelectedNode();
        if (action === 'close') {
          clearSelection();
        } else if (action === 'locate' && node) {
          const view = state.views[node.domain];
          if (view) view.focusRoute(node);
        } else if (action === 'learn' && node && !el.disabled) {
          toggleLearned(node);
        }
      });
    });
  }

  function toggleLearned(node) {
    const learned = learnedSetOf(node.domain);
    const currently = isLearned(node);
    const gate = currently ? canUnlearn(node) : canLearn(node);
    if (!gate.ok) {
      toast(gate.reason, 'error');
      return;
    }
    if (currently) learned.delete(node.id);
    else learned.add(node.id);
    const view = state.views[node.domain];
    if (view) view.setLearned(learned);
    updateSelectionUI();
    markDirty();
    toast(currently ? `已取消学习：${node.name}` : `已学习：${node.name}`, currently ? '' : 'success');
  }

  // ---------------------------------------------------------------------------
  // Saving / archive
  // ---------------------------------------------------------------------------
  function markDirty() {
    state.dirty = true;
    updateSaveState();
    scheduleSave();
  }

  function updateSaveState() {
    const dot = $('#tbStateDot');
    const text = $('#tbSaveState');
    if (!dot || !text) return;
    dot.classList.toggle('dirty', state.dirty);
    text.textContent = state.saving ? '正在保存…' : (state.dirty ? '有未保存的更改' : '所有更改已保存');
  }

  function scheduleSave() {
    if (!state.current) return;
    clearTimeout(state.saveTimer);
    state.saveTimer = setTimeout(() => saveCurrent(true), 900);
  }

  function currentPayload() {
    const cameras = {};
    for (const d of DOMAIN_ORDER) if (state.views[d]) cameras[d] = state.views[d].getCamera();
    return {
      name: state.current.name,
      nodeCount: DATA.nodes.length,
      selection: { ...state.selections },
      learned: Object.fromEntries(DOMAIN_ORDER.map((d) => [d, Array.from(learnedSetOf(d))])),
      cameras,
      variantVisible: state.variantVisible,
      activeDomain: state.activeDomain,
    };
  }

  async function saveCurrent(silent = false) {
    if (!state.current || state.saving) return;
    if (!state.dirty && silent) return;
    state.saving = true;
    updateSaveState();
    const btn = $('#saveBtn');
    if (btn) btn.classList.add('saving');
    try {
      const payload = currentPayload();
      const result = await api.saveTree({ file: state.current._file, data: payload });
      state.current.updatedAt = result.updatedAt;
      state.current.selection = payload.selection;
      state.current.learned = payload.learned;
      state.current.cameras = payload.cameras;
      state.current.variantVisible = payload.variantVisible;
      state.current.activeDomain = payload.activeDomain;
      state.dirty = false;
      updateSaveState();
      await refreshTreeList(false);
      renderSidebar();
      if (!silent) toast('科技树已保存到「科技树存档」', 'success');
    } catch (err) {
      updateSaveState();
      toast('保存失败：' + (err.message || '未知错误'), 'error');
    } finally {
      state.saving = false;
      if (btn) btn.classList.remove('saving');
      updateSaveState();
    }
  }

  async function refreshTreeList(render = true) {
    try {
      state.trees = await api.listTrees();
      $('#treeCountBadge').textContent = String(state.trees.length).padStart(2, '0');
      if (render) {
        renderSidebar();
        renderSplashRecent();
      }
    } catch (err) {
      toast('读取存档失败：' + err.message, 'error');
    }
  }

  function renderSidebar() {
    const list = $('#treeList');
    if (!list) return;
    if (!state.trees.length) {
      list.innerHTML = '<div class="tree-list-empty">暂无科技树档案<br>点击上方按钮创建</div>';
      return;
    }
    list.innerHTML = state.trees.map((tree) => {
      const active = state.current && state.current._file === tree.file;
      return `<div class="tree-item ${active ? 'active' : ''}" data-file="${escapeHtml(tree.file)}" role="button" tabindex="0">
        <div class="tree-item-top">
          <span class="tree-item-name">${escapeHtml(tree.name)}</span>
          <button class="tree-item-menu-btn" data-menu-file="${escapeHtml(tree.file)}" title="更多操作"><svg><use href="#i-dots"></use></svg></button>
        </div>
        <div class="tree-item-meta"><span>${formatDate(tree.updatedAt)}</span><span>·</span><span class="mini-check">◈</span><span>已学 ${tree.learnedCount || 0}</span></div>
      </div>`;
    }).join('');
    $$('#treeList .tree-item').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-menu-file]')) return;
        openTree(el.dataset.file);
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') openTree(el.dataset.file);
      });
    });
    $$('#treeList [data-menu-file]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const tree = state.trees.find((t) => t.file === btn.dataset.menuFile);
        if (tree) openTreeMenu(btn, tree);
      });
    });
  }

  function renderSplashRecent() {
    const wrap = $('#splashRecent');
    if (!wrap) return;
    if (!state.trees.length) {
      wrap.innerHTML = '<span class="empty-mini">尚无存档 · 点击开始创建第一棵科技树</span>';
      return;
    }
    wrap.innerHTML = state.trees.slice(0, 4).map((tree) => `
      <button class="recent-card" data-file="${escapeHtml(tree.file)}">
        <strong>${escapeHtml(tree.name)}</strong>
        <span>${formatDate(tree.updatedAt)} · 已学 ${tree.learnedCount || 0}</span>
      </button>`).join('');
    $$('#splashRecent .recent-card').forEach((el) => el.addEventListener('click', () => openTree(el.dataset.file)));
  }

  function openTreeMenu(anchor, tree) {
    closeContextMenu();
    const menu = document.createElement('div');
    menu.className = 'context-menu';
    menu.innerHTML = `
      <button data-menu-action="rename"><svg><use href="#i-edit"></use></svg>重命名</button>
      <button data-menu-action="folder"><svg><use href="#i-folder"></use></svg>打开存档目录</button>
      <div class="ctx-rule"></div>
      <button data-menu-action="delete" class="danger"><svg><use href="#i-trash"></use></svg>删除科技树</button>`;
    document.body.appendChild(menu);
    const rect = anchor.getBoundingClientRect();
    const mw = menu.offsetWidth;
    const mh = menu.offsetHeight;
    menu.style.left = Math.max(8, Math.min(window.innerWidth - mw - 8, rect.left - mw + 26)) + 'px';
    menu.style.top = Math.max(8, Math.min(window.innerHeight - mh - 8, rect.bottom + 4)) + 'px';
    menu.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-menu-action]');
      if (!btn) return;
      const action = btn.dataset.menuAction;
      closeContextMenu();
      if (action === 'rename') showRenameModal(tree);
      if (action === 'folder') api.openSaves();
      if (action === 'delete') showDeleteModal(tree);
    });
    setTimeout(() => document.addEventListener('click', closeContextMenu, { once: true }), 0);
  }

  function closeContextMenu() {
    $$('.context-menu').forEach((el) => el.remove());
  }

  // ---------------------------------------------------------------------------
  // Modals
  // ---------------------------------------------------------------------------
  function showModal(html) {
    const layer = $('#modalLayer');
    $('#modalCard').innerHTML = html;
    layer.classList.remove('hidden');
    return $('#modalCard');
  }

  function closeModal() {
    $('#modalLayer').classList.add('hidden');
    $('#modalCard').innerHTML = '';
  }

  function defaultTreeName() {
    const n = state.trees.length + 1;
    return `群星科技树-${String(n).padStart(3, '0')}`;
  }

  function showCreateModal() {
    closeContextMenu();
    const card = showModal(`
      <div class="modal-kicker">NEW ARCHIVE / 新建档案</div>
      <h3>创建科技树</h3>
      <p class="modal-desc">为这棵科技树命名。创建后可在同一工作台切换浏览物理学、社会学、工程学、事件科技四棵完整科技树。</p>
      <label class="modal-label" for="createName">科技树名称</label>
      <div class="modal-input-wrap">
        <svg><use href="#i-atlas"></use></svg>
        <input id="createName" class="modal-input" maxlength="60" value="${escapeHtml(defaultTreeName())}" spellcheck="false">
      </div>
      <div class="modal-hint"><span>支持中文 / 英文 / 数字</span><span>存档格式 .tech.json</span></div>
      <div id="createError" class="modal-error"></div>
      <div class="modal-stats">
        ${DOMAIN_ORDER.map((id) => { const d = domainById.get(id); return `<div class="modal-stat" style="--c:${d.color}"><span>${d.en}</span><b>${compactNumber.format(d.stats.nodes)}</b></div>`; }).join('')}
      </div>
      <div class="modal-actions"><button class="modal-btn" data-modal="cancel">取消</button><button class="modal-btn primary" data-modal="create">创建并进入</button></div>`);
    const input = $('#createName', card);
    input.focus();
    input.select();
    const submit = async () => {
      const name = input.value.trim();
      const error = $('#createError', card);
      error.textContent = '';
      if (!name) { error.textContent = '请输入科技树名称'; return; }
      const btn = $('[data-modal="create"]', card);
      btn.disabled = true;
      btn.textContent = '正在创建…';
      try {
        const data = await api.createTree({ name, nodeCount: DATA.nodes.length });
        closeModal();
        await refreshTreeList(false);
        await openTreeData(data);
        toast('科技树已创建 · ' + data.name, 'success');
      } catch (err) {
        error.textContent = err.message || '创建失败';
        btn.disabled = false;
        btn.textContent = '创建并进入';
      }
    };
    $('[data-modal="create"]', card).addEventListener('click', submit);
    $('[data-modal="cancel"]', card).addEventListener('click', closeModal);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
    setTimeout(() => input.focus(), 30);
  }

  function showRenameModal(tree) {
    const card = showModal(`
      <div class="modal-kicker">RENAME ARCHIVE / 重命名</div>
      <h3>重命名科技树</h3>
      <p class="modal-desc">名称也会同步更新为新的存档文件名。</p>
      <label class="modal-label" for="renameName">新的名称</label>
      <div class="modal-input-wrap"><svg><use href="#i-edit"></use></svg><input id="renameName" class="modal-input" maxlength="60" value="${escapeHtml(tree.name)}" spellcheck="false"></div>
      <div id="renameError" class="modal-error"></div>
      <div class="modal-actions"><button class="modal-btn" data-modal="cancel">取消</button><button class="modal-btn primary" data-modal="rename">确认重命名</button></div>`);
    const input = $('#renameName', card);
    input.focus();
    input.select();
    const submit = async () => {
      const name = input.value.trim();
      const error = $('#renameError', card);
      if (!name) { error.textContent = '请输入名称'; return; }
      try {
        const result = await api.renameTree({ file: tree.file, name });
        if (state.current && state.current._file === tree.file) {
          state.current.name = result.name;
          state.current._file = result.file;
          $('#treeTitle').textContent = result.name;
          $('#tbTreeName').textContent = result.name;
        }
        closeModal();
        await refreshTreeList(false);
        renderSidebar();
        toast('已重命名为「' + name + '」', 'success');
      } catch (err) {
        error.textContent = err.message || '重命名失败';
      }
    };
    $('[data-modal="rename"]', card).addEventListener('click', submit);
    $('[data-modal="cancel"]', card).addEventListener('click', closeModal);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
  }

  function showDeleteModal(tree) {
    const card = showModal(`
      <div class="modal-kicker">DELETE ARCHIVE / 删除</div>
      <h3>删除科技树</h3>
      <p class="confirm-copy">确定删除 <b>${escapeHtml(tree.name)}</b> 吗？<br>存档文件会从应用目录中永久移除，此操作无法撤销。</p>
      <div class="modal-actions"><button class="modal-btn" data-modal="cancel">取消</button><button class="modal-btn danger" data-modal="delete">删除</button></div>`);
    $('[data-modal="cancel"]', card).addEventListener('click', closeModal);
    $('[data-modal="delete"]', card).addEventListener('click', async () => {
      try {
        await api.deleteTree({ file: tree.file });
        if (state.current && state.current._file === tree.file) {
          state.current = null;
          showSplash();
        }
        closeModal();
        await refreshTreeList(false);
        renderSidebar();
        renderSplashRecent();
        toast('已删除「' + tree.name + '」');
      } catch (err) {
        toast('删除失败：' + err.message, 'error');
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Open / build app
  // ---------------------------------------------------------------------------
  async function openTree(file) {
    try {
      const data = await api.loadTree({ file });
      await openTreeData(data);
    } catch (err) {
      toast('打开失败：' + (err.message || '文件不可用'), 'error');
    }
  }

  async function openTreeData(data) {
    state.current = data;
    state.selections = { physics: null, society: null, engineering: null, ...(data.selection || {}) };
    for (const d of DOMAIN_ORDER) {
      const key = state.selections[d];
      if (key && !nodeByKey.has(key)) state.selections[d] = null;
    }
    state.learned = { physics: new Set(), society: new Set(), engineering: new Set() };
    const loadedLearned = data.learned || {};
    for (const d of DOMAIN_ORDER) {
      const ids = Array.isArray(loadedLearned[d]) ? loadedLearned[d] : [];
      for (const id of ids) {
        const node = nodeByKey.get(d + ':' + id);
        if (node) state.learned[d].add(id);
      }
    }
    state.activeDomain = DOMAIN_ORDER.includes(data.activeDomain)
      ? data.activeDomain
      : (DOMAIN_ORDER.find((d) => state.selections[d]) || 'physics');
    state.focusDomain = state.selections[state.activeDomain] ? state.activeDomain : (DOMAIN_ORDER.find((d) => state.selections[d]) || null);
    state.cameras = data.cameras || {};
    state.variantVisible = data.variantVisible !== false;
    $('#variantToggleBtn').classList.toggle('on', state.variantVisible);
    state.dirty = false;
    state.query = '';
    $('#searchInput').value = '';
    hideSearchResults();
    $('#treeTitle').textContent = data.name || '未命名科技树';
    $('#tbTreeName').textContent = data.name || '未命名科技树';
    $('#splash').classList.add('hidden');
    $('#app').classList.remove('hidden');
    if (state.splashAnim) state.splashAnim.pause();
    closeTechPanel(true);
    if (!Object.keys(state.views).length) buildViews();
    for (const d of DOMAIN_ORDER) {
      const v = state.views[d];
      v.hasFit = false;
      v.hasCamera = false;
      v.setVariantVisible(state.variantVisible);
      v.setSelected(state.selections[d]);
      v.setLearned(learnedSetOf(d));
      v.setQuery('');
      v.el.classList.remove('panned');
      v.el.classList.toggle('active', d === state.activeDomain);
      if (state.cameras[d]) v.setCameraFromSaved(state.cameras[d]);
      else if (d === state.activeDomain) v.fitReadable(false);
    }
    updateSelectionUI();
    updateSaveState();
    renderSidebar();
    requestAnimationFrame(() => {
      for (const d of DOMAIN_ORDER) state.views[d].resize();
      updateSelectionUI();
    });
  }

  function buildViews() {
    const grid = $('#domainGrid');
    grid.innerHTML = DOMAIN_ORDER.map((id) => `<section class="domain-panel ${id === state.activeDomain ? 'active' : ''}" data-domain="${id}"></section>`).join('');
    for (const id of DOMAIN_ORDER) {
      const el = $(`[data-domain="${id}"]`, grid);
      const view = new TreeView(domainById.get(id), el);
      state.views[id] = view;
    }
  }

  function showSplash() {
    $('#app').classList.add('hidden');
    $('#splash').classList.remove('hidden');
    document.querySelector('.splash').style.display = '';
    if (state.splashAnim) state.splashAnim.resume();
  }

  // ---------------------------------------------------------------------------
  // Search
  // ---------------------------------------------------------------------------
  function runSearch(query) {
    state.query = query.trim().toLowerCase();
    for (const v of Object.values(state.views)) v.setQuery(state.query);
    if (!state.query) {
      hideSearchResults();
      return;
    }
    const results = DATA.nodes
      .filter((n) => n.name.toLowerCase().includes(state.query))
      .sort((a, b) => {
        const ap = a.name.toLowerCase().startsWith(state.query) ? 0 : 1;
        const bp = b.name.toLowerCase().startsWith(state.query) ? 0 : 1;
        if (ap !== bp) return ap - bp;
        return a.name.localeCompare(b.name, 'zh-CN');
      })
      .slice(0, 10);
    const box = $('#searchResults');
    if (!results.length) {
      box.innerHTML = '<div class="search-empty">没有找到匹配的科技</div>';
      box.classList.remove('hidden');
      return;
    }
    box.innerHTML = results.map((n) => {
      const d = domainById.get(n.domain);
      return `<div class="search-result" data-key="${escapeHtml(n.key)}">
        ${n.icon ? `<img src="${n.icon}" alt="">` : ''}
        <div class="sr-main"><strong>${escapeHtml(n.name)}</strong><small><span style="color:${d.color}">${d.name}</span> · ${escapeHtml(categoryOf(n).name)}</small></div>
        <span class="sr-tier">${tierLabel(n)}</span>
      </div>`;
    }).join('');
    box.classList.remove('hidden');
    $$('#searchResults .search-result').forEach((el) => el.addEventListener('click', () => {
      const node = nodeByKey.get(el.dataset.key);
      if (node) jumpToNode(node);
    }));
  }

  function jumpToNode(node) {
    hideSearchResults();
    $('#searchInput').value = node.name;
    state.query = '';
    for (const v of Object.values(state.views)) v.setQuery('');
    if (node.domain !== state.activeDomain) switchDomain(node.domain);
    selectNode(node, { zoom: false, silent: true });
    const view = state.views[node.domain];
    if (view) setTimeout(() => view.focusRoute(node), 360);
  }

  function hideSearchResults() {
    $('#searchResults').classList.add('hidden');
    $('#searchResults').innerHTML = '';
  }

  // ---------------------------------------------------------------------------
  // Window / init
  // ---------------------------------------------------------------------------
  function bindWindowControls() {
    $('#winMin').addEventListener('click', () => api.minimize());
    $('#winMax').addEventListener('click', () => api.toggleMaximize());
    $('#winClose').addEventListener('click', async () => {
      if (state.current && state.dirty) {
        try { await saveCurrent(true); } catch (err) { /* close anyway */ }
      }
      api.close();
    });
    api.onMaximized(() => {});
  }

  function bindGlobalUI() {
    $('#startBtn').addEventListener('click', showCreateModal);
    $('#newTreeBtn').addEventListener('click', showCreateModal);
    $('#renameTitleBtn').addEventListener('click', () => {
      if (!state.current) return;
      showRenameModal({ file: state.current._file, name: state.current.name });
    });
    $('#saveBtn').addEventListener('click', () => saveCurrent(false));
    $('#fitAllBtn').addEventListener('click', () => {
      const view = state.views[state.activeDomain];
      if (view) view.fit(true);
      markDirty();
    });
    $('#focusBranchBtn').addEventListener('click', () => {
      const node = activeSelectedNode();
      if (!node) {
        toast('先在图中选择一个科技');
        return;
      }
      const view = state.views[node.domain];
      if (view) view.focusRoute(node);
    });
    $('#variantToggleBtn').addEventListener('click', () => {
      state.variantVisible = !state.variantVisible;
      for (const v of Object.values(state.views)) v.setVariantVisible(state.variantVisible);
      $('#variantToggleBtn').classList.toggle('on', state.variantVisible);
      if (!state.variantVisible) {
        for (const d of DOMAIN_ORDER) {
          const selected = state.selections[d] ? nodeByKey.get(state.selections[d]) : null;
          if (selected && selected.variant) selectNode(null, { domain: d, silent: true });
        }
      }
      toast(state.variantVisible ? '已显示替换科技' : '已隐藏替换科技');
      markDirty();
    });
    $('#domainTabs').addEventListener('click', (e) => {
      const tab = e.target.closest('[data-domain-tab]');
      if (tab) switchDomain(tab.dataset.domainTab);
    });
    $('#storageBtn').addEventListener('click', () => api.openSaves());
    $('#openFolderBtn').addEventListener('click', () => api.openSaves());
    $('#exportBtn').addEventListener('click', exportCanvas);
    $('#searchInput').addEventListener('input', (e) => runSearch(e.target.value));
    $('#searchInput').addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.target.value = '';
        runSearch('');
        e.target.blur();
      }
      if (e.key === 'Enter') {
        const first = $('#searchResults .search-result');
        if (first) first.click();
      }
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-box')) hideSearchResults();
      if (!e.target.closest('.context-menu') && !e.target.closest('[data-menu-file]')) closeContextMenu();
    });
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        $('#searchInput').focus();
        $('#searchInput').select();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveCurrent(false);
      }
      if (e.key === 'Escape') {
        if (!$('#modalLayer').classList.contains('hidden')) closeModal();
        else if (!$('#searchResults').classList.contains('hidden')) hideSearchResults();
        else if ($('#techPanel').classList.contains('open')) clearSelection();
      }
      if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === 'n' && document.activeElement.tagName !== 'INPUT') {
        if (state.current) showCreateModal();
      }
    });
    $('#modalLayer').addEventListener('click', (e) => {
      if (e.target.id === 'modalLayer' || e.target.classList.contains('modal-backdrop')) closeModal();
    });
    window.addEventListener('resize', () => {
      for (const v of Object.values(state.views)) v.resize();
    });
    window.addEventListener('beforeunload', () => {
      if (state.current && state.dirty) {
        try { saveCurrent(true); } catch (err) { /* noop */ }
      }
    });
  }

  async function exportCanvas() {
    if (!state.current) return;
    try {
      const view = state.views[state.activeDomain];
      if (!view) return;
      const big = document.createElement('canvas');
      const ratio = window.devicePixelRatio || 1;
      const r = view.canvas.getBoundingClientRect();
      const width = Math.round(r.width * ratio);
      const height = Math.round(r.height * ratio);
      big.width = width;
      big.height = height;
      const ctx = big.getContext('2d');
      ctx.fillStyle = '#08090e';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(view.canvas, 0, 0, width, height);
      const dataUrl = big.toDataURL('image/png');
      const result = await api.exportPng({ name: state.current.name + '-' + domainById.get(state.activeDomain).name, dataUrl });
      if (result && result.ok) toast('已导出图片：' + result.filePath, 'success');
    } catch (err) {
      toast('导出失败：' + (err.message || '未知错误'), 'error');
    }
  }

  function renderTopStats() {
    const box = $('#topStats');
    if (!box) return;
    box.innerHTML = DOMAIN_ORDER.map((id) => {
      const d = domainById.get(id);
      return `<div class="top-stat" style="--stat:${d.color}"><i></i><b>${d.name}</b><span>${compactNumber.format(d.stats.nodes)}</span></div>`;
    }).join('');
  }

  async function init() {
    renderTopStats();
    renderTabs();
    $('#variantToggleBtn').classList.toggle('on', state.variantVisible);
    try {
      state.info = await api.info();
      $('#storagePath').textContent = state.info.savesDir;
      $('#sideDataCount').textContent = `灰机wiki · ${DATA.nodes.length} TECH · ${DATA.edges.length} LINK`;
    } catch (err) {
      $('#storagePath').textContent = '科技树存档';
    }
    $('#splashNodeCount').textContent = compactNumber.format(DATA.nodes.length);
    $('#splashPhysicsCount').textContent = compactNumber.format(domainById.get('physics').stats.nodes);
    $('#splashSocietyCount').textContent = compactNumber.format(domainById.get('society').stats.nodes);
    $('#splashEngineeringCount').textContent = compactNumber.format(domainById.get('engineering').stats.nodes);
    $('#splashEventsCount').textContent = compactNumber.format(domainById.get('events').stats.nodes);
    state.splashAnim = initSplashStars();
    bindWindowControls();
    bindGlobalUI();
    await refreshTreeList(true);
    renderSplashRecent();
  }

  window.__atlasDebug = {
    state,
    DATA,
    selectNode,
    saveCurrent,
    openTree,
    openTreeData,
    get views() { return state.views; },
    fitAll: () => Object.values(state.views).forEach((v) => v.fit(false)),
    renderAll: () => Object.values(state.views).forEach((v) => v.render()),
  };

  init();
})();


