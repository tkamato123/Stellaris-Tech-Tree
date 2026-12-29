'use strict';

(() => {
  const font = '"Segoe UI","Microsoft YaHei UI","Microsoft YaHei","PingFang SC",sans-serif';
  const gold = '#f5cc7f', blue = '#6fcaff', red = '#ff798f';
  const normal = '#659bcd', muted = '#a4bad1', white = '#eff6ff';
  const areaName = {physics:'物理学',society:'社会学',engineering:'工程学'};

  // file: URLs can display successfully while still tainting a canvas. Test
  // each source on an isolated pixel before drawing it onto the full export.
  async function safeIcons(cells) {
    const images = new Map(), probe = document.createElement('canvas');
    probe.width = probe.height = 1;
    const test = probe.getContext('2d', {willReadFrequently:true});
    if (!test) return images;
    const urls = new Set(cells.map(p => p.n.icon).filter(Boolean));
    await Promise.all(Array.from(urls, src => new Promise(resolve => {
      const image = new Image();
      const finish = () => {
        clearTimeout(timer);
        image.onload = image.onerror = null;
        resolve();
      };
      const timer = setTimeout(finish, 2500);
      image.onerror = finish;
      image.onload = () => {
        try {
          test.drawImage(image, 0, 0, 1, 1);
          test.getImageData(0, 0, 1, 1);
          images.set(src, image);
        } catch {
          probe.width = 1;
        }
        finish();
      };
      image.src = src;
    })));
    return images;
  }

  window.exportTreePng = async function({graph, title, levels = {}, favorites = [], active, linkFocus=null, palette = {}}) {
    const cells = Array.from(graph.cells.values()), stars = new Set(favorites);
    const learned = {...levels};
    const total = cells.length, complete = cells.filter(p => learned[p.n.id] > 0).length;
    const width = Math.max(510, graph.w), compact = width < 920;
    const top = compact ? 185 : 153;
    const height = top + graph.h + 18;
    const offset = (width - graph.w) / 2;
    const images = await safeIcons(cells);

    // At most ~56 MB for the RGBA surface. Small routes get 2x resolution.
    const scale = Math.min(2, 15360 / Math.max(width,height), Math.sqrt(14000000 / (width * height)));
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(width * scale);
    canvas.height = Math.ceil(height * scale);
    const ctx = canvas.getContext('2d',{alpha:false});
    if (!ctx) throw new Error('无法创建导出画布');
    const label = (str,x,y,size,color,weight=400,align='left',maxWidth=width) => {
      ctx.font = weight + ' ' + size + 'px ' + font;
      ctx.fillStyle = color;
      ctx.textAlign = align;
      ctx.fillText(str, x, y, maxWidth);
    };
    const box = (x,y,w,h,r,fill,stroke,lw=1) => {
      ctx.beginPath();
      ctx.roundRect(x,y,w,h,r);
      if (fill) { ctx.fillStyle=fill; ctx.fill(); }
      if (stroke) { ctx.lineWidth=lw; ctx.strokeStyle=stroke; ctx.stroke(); }
    };
    const gradient = (x,w,start,end) => {
      const paint = ctx.createLinearGradient(x,0,x+w,0);
      paint.addColorStop(0,start);
      paint.addColorStop(1,end);
      return paint;
    };
    const line = (path,color,weight,dash=[]) => {
      ctx.setLineDash(dash);
      ctx.strokeStyle=color;
      ctx.lineWidth=weight;
      ctx.stroke(path);
      ctx.setLineDash([]);
    };
    const header = () => {
      ctx.fillStyle=gradient(0,width,'#102641','#0b182b');
      ctx.fillRect(0,0,width,top-38);
      const version = window.ATLAS_DATA?.version || '4.6';
      label('群星科技树    ·    STELLARIS    ' + version,32,24,12,blue,600);
      label(title || '科技路线',32,55,24,white,600,'left',width-245);
      label('已研究   ' + complete + ' / ' + total, width-32,33,15,gold,600,'right');
      box(width-194,53,162,5,2.5,'#29405a');
      if (complete) box(width-194,53,162*complete/total,5,2.5,gold);
      const guides = [
        ['普通连线',normal],['直接前置',linkColors.incoming],['直接后续',linkColors.outgoing],['两端已研究',gold],
        ['当前选择',blue],['收藏',gold],['稀有科技','#d497ff'],['危险科技',red]
      ];
      guides.forEach(([text,color],i) => {
        const x=32+(i%(compact?4:8))*Math.min(125,(width-66)/(compact?4:8));
        const y=91+(compact&&i>3?30:0);
        if (i<4) line(new Path2D('M'+x+' '+y+'h24'),color,2.2);
        else if(i===4) box(x+4,y-6,16,12,3,'#1c3d5d',blue,1.6);
        else label(i===5?'★':'◆',x+12,y,i===5?17:12,color,500,'center');
        label(text,x+32,y,12.5,'#c8d7e9');
      });
    };
    const node = ({n,x,y}) => {
      const done = learned[n.id]>0, selected = n.id===active;
      const tone = palette[n.area] || blue;
      const color = done ? gold : selected ? blue : tone;
      const fill = done ? gradient(x,CW,'#352d21','#1b242f') :
        selected ? gradient(x,CW,'#1f486b','#142f4f') : gradient(x,CW,'#162d43','#101e32');
      if (selected) box(x-3,y-3,CW+6,CH+6,11,null,blue,2);
      box(x,y,CW,CH,8,fill,done||selected?color:tone+'8c',done?1.6:1);
      box(x-1.5,y+20,3,CH-40,1.5,color);
      const image = images.get(n.icon);
      const tx = x+(image?70:13), span = x+CW-tx-10;
      if (image) {
        ctx.save();
        box(x+11,y+12,48,48,5,'#071321','#485d76');
        ctx.clip();
        ctx.drawImage(image,x+11,y+12,48,48);
        ctx.restore();
      }
      label(n.name,tx,y+25,n.name.length>8?14:15.5,white,600,'left',span);
      const cost = n.start ? '起始' : n.cost==null ? '特殊' : n.cost.toLocaleString('zh-CN');
      const sub = (image?'':areaName[n.area]+' · ') + n.category + ' · T' + n.tier + ' · ' + cost;
      label(sub,tx,y+49,12,done?gold:muted,400,'left',span-8);
      if (n.rare || n.danger) label('◆',x+CW-11,y+CH-10,10,n.danger?red:'#d497ff',400,'center');
      if (done) {
        const badge = learned[n.id]>1 ? '×'+learned[n.id] : '✓';
        const w = Math.max(20,badge.length*7+10);
        box(x+CW-w+5,y-8,w,19,9.5,gold);
        label(badge,x+CW+5-w/2,y+1,12,'#0a1828',700,'center');
      }
      if (stars.has(n.id)) {
        box(x-5,y-8,20,19,9.5,'#27384b','#c09c5b');
        label('★',x+5,y+1,13,gold,500,'center');
      }
    };
    const paint = () => {
      ctx.setTransform(scale,0,0,scale,0,0);
      ctx.imageSmoothingQuality='high';
      ctx.lineCap='round';
      ctx.textBaseline='middle';
      ctx.fillStyle='#070f1d';
      ctx.fillRect(0,0,width+1,height+1);
      header();
      ctx.translate(offset,top);
      for (const col of graph.cols) {
        const x=col.x;
        box(x-9,-36,CW+18,graph.h+39,8,col.index%2?'#0a1526':'#0c192b');
        const count=col.items.filter(n=>learned[n.id]>0).length;
        const name=col.tier===0?'起始科技':'第'+col.tier+'阶';
        label('T'+col.tier+'   '+name,x+5,-13,14,blue,600);
        label(count+' / '+col.items.length,x+CW-5,-13,13,muted,500,'right');
        box(x,-1,CW,1,0,'#223a53');
      }
      for(const l of graph.links) {
        const from=l.s.n.id,to=l.t.n.id;
        const state=researchLinkState(from,to,linkFocus,learned[from]>0,learned[to]>0);
        const done=state==='learned',focused=state==='incoming'||state==='outgoing';
        const color=done?gold:focused?linkColors[state]:normal;
        const dash=done?[]:l.alt?[5,5]:l.cross?[8,5]:[];
        ctx.globalAlpha=focused||done?1:0.8;
        line(new Path2D(curve(linkPoints(l))),color,focused?2.9:done?2.2:1.65,dash);
      }
      ctx.globalAlpha=1;
      cells.forEach(node);
    };
    const encode = () => new Promise((resolve,reject) => {
      canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG 编码失败')), 'image/png');
    });
    try {
      paint();
      return await encode();
    } catch(error) {
      if (error.name!=='SecurityError' || !images.size) throw error;
      images.clear();
      canvas.width=canvas.width;
      paint();
      return await encode();
    } finally {
      images.clear();
      canvas.width=canvas.height=1;
    }
  };
})();
