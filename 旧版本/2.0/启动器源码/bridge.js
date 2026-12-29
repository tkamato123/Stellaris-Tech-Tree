(() => {
  'use strict';
  if (window !== window.top || location.origin !== 'https://atlas.localhost' ||
      location.pathname !== '/index.html') return;

  const host = window.chrome.webview;
  const pending = new Map();
  let sequence = 0;
  let readable = false;
  function request(action, payload = '') {
    return new Promise((resolve, reject) => {
      const id = String(++sequence);
      pending.set(id, {resolve, reject});
      try {
        host.postMessage(id + ':' + action + ':' + payload);
      } catch (e) {
        pending.delete(id);
        reject(e);
      }
    });
  }
  host.addEventListener('message', ({data}) => {
    if (typeof data !== 'string') return;
    const end = data.indexOf(':');
    const id = data.slice(0, end);
    const message = pending.get(id);
    if (!message || end < 1) return;
    pending.delete(id);
    const payload = data.slice(end + 3);
    if (data.slice(end + 1, end + 3) === '1:') message.resolve(payload);
    else message.reject(new Error(payload));
  });
  Object.defineProperty(window, 'atlas', {value: Object.freeze({
    async readBackup() {
      readable = false;
      const raw = await request('read');
      if (raw === '') {
        readable = true;
        return null;
      }
      try {
        const value = JSON.parse(raw);
        if (typeof value !== 'object' || !value || Array.isArray(value)) throw new Error();
        readable = true;
        return value;
      } catch {
        throw new Error('自动备份内容损坏，已停止覆盖。请检查科技树存档文件夹。');
      }
    },
    async backup(data) {
      if (!readable) throw new Error('请先成功读取原备份。为保护原文件，本次未写入。');
      if (typeof data !== 'object' || !data || Array.isArray(data)) throw new Error('存档格式错误。');
      const json = JSON.stringify(data);
      if (!json || json[0] !== '{') throw new Error('存档格式错误。');
      await request('write', json);
      return true;
    },
    async openSaves() {
      await request('open');
      return true;
    }
  })});
})();
