(() => {
  if (window.__tsv) return;
  const S = window.__tsv = { pot: null, potVideo: null, client: null, waiters: [] };

  const origFetch = window.fetch;

  function sniff(url) {
    try {
      if (!url || url.indexOf('/api/timedtext') === -1) return;
      const u = new URL(url, location.origin);
      const pot = u.searchParams.get('pot');
      if (!pot) return;
      S.pot = pot;
      S.potVideo = u.searchParams.get('v');
      S.client = u.searchParams.get('c') || 'WEB';
      const w = S.waiters.splice(0);
      w.forEach(fn => fn());
    } catch (e) {}
  }

  window.fetch = function (input, init) {
    try { sniff(typeof input === 'string' ? input : input && input.url); } catch (e) {}
    return origFetch.apply(this, arguments);
  };

  const origOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url) {
    try { sniff(String(url)); } catch (e) {}
    return origOpen.apply(this, arguments);
  };

  function videoIdFromUrl() {
    const u = new URL(location.href);
    if (u.pathname === '/watch') return u.searchParams.get('v');
    const m = u.pathname.match(/^\/(shorts|live)\/([\w-]{6,})/);
    return m ? m[2] : null;
  }

  function players() {
    return ['movie_player', 'shorts-player']
      .map(id => document.getElementById(id))
      .filter(p => p && typeof p.getPlayerResponse === 'function');
  }

  function currentResponse() {
    const id = videoIdFromUrl();
    if (!id) return { error: 'NOT_VIDEO' };
    for (const p of players()) {
      try {
        const r = p.getPlayerResponse();
        if (r && r.videoDetails && r.videoDetails.videoId === id) return { player: p, response: r };
      } catch (e) {}
    }
    const init = window.ytInitialPlayerResponse;
    if (init && init.videoDetails && init.videoDetails.videoId === id) return { player: players()[0] || null, response: init };
    return { error: 'NOT_LOADED' };
  }

  function textOf(t) {
    if (!t) return '';
    if (t.simpleText) return t.simpleText;
    if (t.runs) return t.runs.map(r => r.text).join('');
    return '';
  }

  function tracksOf(response) {
    const list = (((response.captions || {}).playerCaptionsTracklistRenderer || {}).captionTracks) || [];
    return list.map((t, i) => ({
      index: i,
      lang: t.languageCode,
      name: textOf(t.name) || t.languageCode,
      auto: t.kind === 'asr',
      url: t.baseUrl
    }));
  }

  function info() {
    const cur = currentResponse();
    if (cur.error) return cur;
    const d = cur.response.videoDetails || {};
    const tracks = tracksOf(cur.response).map(({ url, ...rest }) => rest);
    return {
      id: d.videoId,
      title: d.title || '',
      author: d.author || '',
      seconds: Number(d.lengthSeconds) || 0,
      thumb: `https://i.ytimg.com/vi/${d.videoId}/mqdefault.jpg`,
      tracks
    };
  }

  function buildUrl(base, id) {
    const u = new URL(base, location.origin);
    u.searchParams.set('fmt', 'json3');
    if (S.pot && S.potVideo === id) {
      u.searchParams.set('pot', S.pot);
      u.searchParams.set('c', S.client || 'WEB');
    }
    return u.toString();
  }

  async function get(url) {
    const r = await origFetch(url, { credentials: 'include' });
    if (!r.ok) return null;
    const t = await r.text();
    if (!t || !t.trim()) return null;
    try { return JSON.parse(t); } catch (e) { return null; }
  }

  function waitPot(id, ms) {
    if (S.pot && S.potVideo === id) return Promise.resolve(true);
    return new Promise(resolve => {
      const timer = setTimeout(() => resolve(false), ms);
      S.waiters.push(() => { clearTimeout(timer); resolve(S.potVideo === id); });
    });
  }

  async function primePot(player, lang, id) {
    if (!player) return false;
    let wasOn = false;
    try { wasOn = !!(player.getOption('captions', 'track') || {}).languageCode; } catch (e) {}
    try {
      player.loadModule('captions');
      player.setOption('captions', 'track', { languageCode: lang });
    } catch (e) {}
    const ok = await waitPot(id, 5000);
    if (!wasOn) {
      try { player.unloadModule('captions'); } catch (e) {}
    }
    return ok;
  }

  function parse(json) {
    const events = (json && json.events) || [];
    const cues = [];
    for (const ev of events) {
      if (!ev.segs || ev.aAppend) continue;
      const text = ev.segs.map(s => s.utf8 || '').join('').replace(/\u200b/g, '').replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
      if (!text) continue;
      const start = ev.tStartMs || 0;
      const end = start + (ev.dDurationMs || 0);
      const offs = ev.segs.map(x => x.tOffsetMs || 0);
      const lastWord = Math.max.apply(null, offs);
      const speech = lastWord > 0 ? Math.min(end, start + lastWord + 400) : end;
      cues.push({ start, end, speech, text });
    }
    cues.sort((a, b) => a.start - b.start);
    const out = [];
    for (const c of cues) {
      const prev = out[out.length - 1];
      if (prev && prev.text === c.text && c.start - prev.end < 1500) { prev.end = Math.max(prev.end, c.end); prev.speech = Math.max(prev.speech, c.speech); continue; }
      out.push(c);
    }
    for (let i = 0; i < out.length; i++) {
      out[i].pause = i < out.length - 1 ? Math.max(0, out[i + 1].start - out[i].speech) : 0;
      delete out[i].speech;
    }
    for (let i = 0; i < out.length - 1; i++) {
      if (out[i].end > out[i + 1].start) out[i].end = out[i + 1].start;
      if (out[i].end <= out[i].start) out[i].end = out[i].start + 1000;
    }
    return out;
  }

  async function cues(index) {
    const cur = currentResponse();
    if (cur.error) throw new Error(cur.error);
    const id = cur.response.videoDetails.videoId;
    const track = tracksOf(cur.response)[index];
    if (!track) throw new Error('NO_TRACK');
    let json = await get(buildUrl(track.url, id));
    if (!json || !(json.events || []).length) {
      if (await primePot(cur.player, track.lang, id)) json = await get(buildUrl(track.url, id));
    }
    const list = parse(json);
    if (!list.length) throw new Error('EMPTY');
    return { cues: list, lang: track.lang, auto: track.auto, title: cur.response.videoDetails.title || id, id };
  }

  window.addEventListener('message', async e => {
    if (e.source !== window || !e.data || e.data.source !== 'tsv-bridge') return;
    const { id, cmd, args } = e.data;
    let result;
    try {
      if (cmd === 'info') result = info();
      else if (cmd === 'cues') result = await cues(args.index);
      else result = { error: 'UNKNOWN_CMD' };
    } catch (err) {
      result = { error: err.message || String(err) };
    }
    window.postMessage({ source: 'tsv-main', id, result }, '*');
  });
})();
