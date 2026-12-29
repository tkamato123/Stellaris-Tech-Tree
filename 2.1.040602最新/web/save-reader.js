// 本地读取 Stellaris 文本存档，不上传文件，也不修改原存档。
(() => {
  'use strict';
  const limit = 256 * 1024 * 1024;
  const decoder = new TextDecoder('utf-8');
  const checksumTable = Uint32Array.from({ length: 256 }, (_, value) => {
    for (let n = 0; n < 8; n++) value = (value >>> 1) ^ ((value & 1) ? 0xedb88320 : 0);
    return value;
  });
  function fail(text = '无法识别存档结构。请选择完整的《群星》.sav 存档。') {
    throw new Error(text);
  }

  // 使用中央目录取压缩长度，兼容尾随数据描述符。仅展开 gamestate。
  async function readGame(file) {
    if (!file || file.size < 22 || !file.slice) fail();
    if (file.size > limit) fail('存档超过 256 MB，无法在本地安全展开。');
    const view = async (pos, len) => {
      if (pos < 0 || pos + len > file.size) fail();
      return new DataView(await file.slice(pos, pos + len).arrayBuffer());
    };
    const tailLen = Math.min(file.size, 65557);
    const tail = await view(file.size - tailLen, tailLen);
    let end = tailLen - 22;
    while (end >= 0 && (tail.getUint32(end, true) !== 0x06054b50 ||
      end + 22 + tail.getUint16(end + 20, true) !== tailLen)) end--;
    if (end < 0) fail('未找到存档目录，请选择原始 .sav 文件。');
    const count = tail.getUint16(end + 10, true);
    const size = tail.getUint32(end + 12, true);
    const offset = tail.getUint32(end + 16, true);
    if (count > 512 || size > 1024 * 1024) fail();
    const dir = await view(offset, size);
    for (let i = 0, pos = 0; i < count; i++) {
      if (pos + 46 > size || dir.getUint32(pos, true) !== 0x02014b50) fail();
      const u16 = field => dir.getUint16(pos + field, true);
      const u32 = field => dir.getUint32(pos + field, true);
      const next = pos + 46 + u16(28) + u16(30) + u16(32);
      if (next > size) fail();
      const name = decoder.decode(new Uint8Array(dir.buffer, pos + 46, u16(28)));
      if (name === 'gamestate') {
        if (u16(8) & 1) fail('无法读取加密存档。');
        const method = u16(10);
        const packed = u32(20);
        const length = u32(24);
        if (length > limit) fail('展开后的存档超过 256 MB，请使用较小的存档。');
        if (method !== 0 && method !== 8) fail('存档使用的压缩格式暂不支持。');
        const local = await view(u32(42), 30);
        if (local.getUint32(0, true) !== 0x04034b50 || local.getUint16(8, true) !== method) fail();
        const start = u32(42) + 30 + local.getUint16(26, true) + local.getUint16(28, true);
        if (start + packed > offset || !length) fail();
        let stream = file.slice(start, start + packed).stream();
        if (method === 8) {
          try {
            stream = stream.pipeThrough(new DecompressionStream('deflate-raw'));
          } catch {
            fail('当前内核不支持 ZIP 解压，请更新 WebView2、Edge 或 Chrome。');
          }
        }
        const bytes = new Uint8Array(length);
        const reader = stream.getReader();
        let n = 0, crc = -1;
        for (;;) {
          let chunk;
          try { chunk = await reader.read(); }
          catch { fail('存档解压失败，请检查文件是否完整。'); }
          if (chunk.done) break;
          const part = chunk.value;
          if (n + part.length > length) {
            await reader.cancel();
            fail();
          }
          bytes.set(part, n);
          n += part.length;
          for (let j = 0; j < part.length; j++) crc = (crc >>> 8) ^ checksumTable[(crc ^ part[j]) & 255];
        }
        if (n !== length || (~crc >>> 0) !== u32(16)) fail('存档完整性校验失败，请重新选择文件。');
        return bytes;
      }
      pos = next;
    }
    fail('未找到 gamestate，请选择《群星》的 .sav 文件。');
  }

  // 直接扫描 UTF-8 字节。跳过行星、舰队等大块数据，不构建整份存档的语法树。
  function parse(data) {
    let i = data[0] === 239 && data[1] === 187 && data[2] === 191 ? 3 : 0;
    const decode = (a, b) => decoder.decode(data.subarray(a, b));
    const comment = () => { while (i < data.length && data[i] !== 10 && data[i] !== 13) i++; };
    function space() {
      while (i < data.length) {
        if (data[i] === 35) comment();
        else if (data[i] <= 32) i++;
        else break;
      }
    }
    function quoted() {
      while (i < data.length) {
        const c = data[i++];
        if (c === 34) return;
        if (c === 92) i++;
      }
      fail();
    }
    function word() {
      const start = i;
      if (data[i] === 34) {
        i++;
        quoted();
        return decode(start + 1, i - 1).replace(/\\(["\\])/g, '$1');
      }
      while (data[i] > 32 && ![35, 61, 123, 125, 34].includes(data[i])) i++;
      if (i === start) fail();
      return decode(start, i);
    }
    function skipBlock() {
      let depth = 1;
      while (i < data.length) {
        const c = data[i++];
        if (c === 34) quoted();
        else if (c === 35) comment();
        else if (c === 123) depth++;
        else if (c === 125 && --depth === 0) return;
      }
      fail();
    }
    // block 回调只进入指定子块。返回 false 表示跳过整个子块。
    function fields(scalar, block = () => false, root = false) {
      for (;;) {
        space();
        if (i >= data.length) {
          if (!root) fail();
          return;
        }
        if (data[i] === 125) {
          if (root) fail();
          i++;
          return;
        }
        let key = '';
        if (data[i] !== 123) {
          key = word();
          space();
          if (data[i] !== 61) continue;
          i++;
          space();
        }
        if (data[i] === 123) {
          i++;
          if (block(key) === false) skipBlock();
        } else scalar(key, word());
      }
    }
    const players = new Set(), countries = [];
    let version = '', date = '', savedName = '';
    function player(key, value) {
      if (key === 'country' && /^\d+$/.test(value)) players.add(value);
    }
    function research(techs) {
      // technology/level 仅按 tech_status 直属字段配对。候选、队列和进度块全部跳过。
      let id;
      fields((key, value) => {
        if (key === 'technology' && /^[\w.:-]{1,256}$/.test(value)) id = value;
        else {
          if (key === 'level' && id && /^\d+$/.test(value) && +value > 0 && Number.isSafeInteger(+value)) {
            techs[id] = Math.max(techs[id] || 0, +value);
          }
          id = undefined;
        }
      });
    }
    function country(id) {
      if (!/^\d+$/.test(id)) return false;
      let name = '', type = '';
      const techs = Object.create(null);
      fields((key, value) => {
        if (key === 'name') name = value;
        if (key === 'type') type = value;
      }, key => {
        if (key === 'name') fields((field, value) => { if (field === 'key') name = value; });
        else if (key === 'tech_status') research(techs);
        else return false;
      });
      if (Object.keys(techs).length) countries.push({ id, name, type, techs });
    }
    fields((key, value) => {
      if (key === 'version') version = value;
      if (key === 'date') date = value;
      if (key === 'name') savedName = value;
    }, key => {
      if (key === 'player') fields(player, () => fields(player));
      else if (key === 'country') fields(() => {}, country);
      else return false;
    }, true);
    if (!countries.length) fail('没有找到已研究的科技。请使用《群星》4.6 的文本格式存档。');
    const rank = c => players.has(c.id) ? 0 : c.type === 'default' ? 1 : 2;
    countries.sort((a, b) => rank(a) - rank(b) || +a.id - +b.id);
    return {
      version, date,
      countries: countries.map(({ id, name, techs }) => {
        const player = players.has(id);
        if (player && players.size === 1 && savedName) name = savedName;
        if (!name || /%|^(NAME_|SCRIPTED_)/.test(name)) name = '帝国 #' + id;
        return { id, name, player, techs };
      })
    };
  }

  window.readStellarisSave = async file => parse(await readGame(file));
})();
