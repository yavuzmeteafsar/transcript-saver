(() => {
  let seq = 0;
  const waiting = new Map();
  window.addEventListener('message', e => {
    if (e.source !== window || !e.data || e.data.source !== 'tsv-main') return;
    const cb = waiting.get(e.data.id);
    if (cb) { waiting.delete(e.data.id); cb(e.data.result); }
  });
  chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
    if (!msg || !msg.tsv) return;
    const id = ++seq;
    const timer = setTimeout(() => { waiting.delete(id); reply({ error: 'TIMEOUT' }); }, 15000);
    waiting.set(id, result => { clearTimeout(timer); reply(result); });
    window.postMessage({ source: 'tsv-bridge', id, cmd: msg.cmd, args: msg.args || {} }, '*');
    return true;
  });
})();
