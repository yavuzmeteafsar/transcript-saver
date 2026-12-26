const SITE = { pattern: '*://www.youtube.com/*', home: 'https://www.youtube.com/', test: /^https:\/\/www\.youtube\.com\// };
const FORMATS = ['txt', 'srt', 'vtt'];
const LANGS = ['tr', 'en', 'de', 'fr', 'es', 'it', 'pt', 'nl', 'ru', 'uk', 'pl', 'ar', 'fa', 'he', 'hi', 'ja', 'ko', 'zh', 'id', 'az', 'el', 'sv', 'no', 'da', 'fi', 'cs', 'ro', 'hu', 'bg', 'vi', 'th'];

const I18N = {
  tr: {
    current: 'Bu sekmedeki video',
    other: 'Diğer sekmedeki video',
    refresh: '↻ Yenile',
    language: 'Altyazı dili',
    format: 'Biçim',
    auto: 'otomatik',
    download: 'İndir',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    saved: 'Kaydedildi',
    working: 'Altyazı alınıyor…',
    lines: n => `${n} satır`,
    fmtHint: { txt: 'Düz metin. Okumak ya da yapay zekâya yapıştırmak için, her satırda [dk:sn] damgası var.', srt: 'Altyazı dosyası. VLC, IINA ya da Premiere gibi oynatıcı ve kurgu programlarında videoyla birlikte açılır.', vtt: 'Web altyazısı. Sadece kendi sitende bir videoya altyazı ekleyeceksen gerekir.' },
    aiTitle: 'AI modu',
    aiText: { on: 'Gürültü satırları atılır, TXT 30 saniyelik paragraflara bölünür.', off: 'Altyazı olduğu gibi alınır.' },
    theme: 'Görünüm',
    themes: { system: 'Sistem', light: 'Açık', dark: 'Koyu' },
    noTabTitle: 'Açık video sekmesi yok',
    noTabText: 'Bir video aç, sonra buraya dön.',
    open: 'Siteyi aç',
    notVideoTitle: 'Bu sayfada video yok',
    notVideoText: 'Bir video sayfası aç, sonra tekrar dene.',
    notReadyTitle: 'Sekme hazır değil',
    notReadyText: 'Eklenti bu sekme açıldıktan sonra yüklendi.',
    reloadTab: 'Sekmeyi yenile',
    reloadedTitle: 'Yenilendi',
    reloadedText: 'Video yüklenince eklentiyi tekrar aç.',
    loadingTitle: 'Video henüz yüklenmedi',
    loadingText: 'Oynatıcı açılınca Yenile\'ye bas.',
    settings: 'Ayarlar',
    back: 'Geri',
    prefTitle: 'Tercih ettiğin diller',
    prefText: 'Videoda bu dillerde altyazı varsa sırayla ilk bulunan seçilir.',
    prefSlot: n => `${n}. dil`,
    none: 'Yok',
    onlyPref: 'Listede sadece bu dilleri göster',
    onlyPrefText: 'Hiçbiri yoksa bütün diller gösterilir.',
    moreLangs: n => `Diğer diller (${n})…`,
    prefSaved: 'Ayarlar kaydedildi',
    noSubsTitle: 'Altyazı yok',
    noSubsText: 'Bu videoda altyazı bulunmuyor. Eklenti sesten transkript çıkarmaz.',
    errorTitle: 'Bir sorun oldu',
    errPrefix: 'Hata: ',
    errors: { NO_BRIDGE: 'sekmeyi yenile', TIMEOUT: 'sayfa yanıt vermedi', NO_TRACK: 'altyazı bulunamadı', EMPTY: 'altyazı boş geldi, videoyu bir kez oynatıp tekrar dene', NOT_LOADED: 'video yüklenmedi', NOT_VIDEO: 'video sayfası değil', NO_RESPONSE: 'yanıt yok', UNKNOWN_CMD: 'bilinmeyen komut' }
  },
  en: {
    current: 'Video in this tab',
    other: 'Video in another tab',
    refresh: '↻ Refresh',
    language: 'Caption language',
    format: 'Format',
    auto: 'auto-generated',
    download: 'Download',
    copy: 'Copy',
    copied: 'Copied',
    saved: 'Saved',
    working: 'Fetching captions…',
    lines: n => `${n} lines`,
    fmtHint: { txt: 'Plain text. For reading or pasting into an AI assistant, with an [mm:ss] stamp on every line.', srt: 'Subtitle file. Opens alongside the video in players and editors like VLC, IINA or Premiere.', vtt: 'Web subtitles. Only needed if you add captions to a video on your own site.' },
    aiTitle: 'AI mode',
    aiText: { on: 'Drops noise lines and groups TXT into 30-second paragraphs.', off: 'Captions are kept exactly as they are.' },
    theme: 'Appearance',
    themes: { system: 'System', light: 'Light', dark: 'Dark' },
    noTabTitle: 'No open video tab',
    noTabText: 'Open a video, then come back here.',
    open: 'Open site',
    notVideoTitle: 'No video on this page',
    notVideoText: 'Open a video page, then try again.',
    notReadyTitle: 'Tab not ready',
    notReadyText: 'The extension was loaded after this tab was opened.',
    reloadTab: 'Reload tab',
    reloadedTitle: 'Reloaded',
    reloadedText: 'Reopen the extension once the video loads.',
    loadingTitle: 'Video not loaded yet',
    loadingText: 'Press Refresh once the player is ready.',
    settings: 'Settings',
    back: 'Back',
    prefTitle: 'Preferred languages',
    prefText: 'If the video has captions in these languages, the first one found is picked.',
    prefSlot: n => `Language ${n}`,
    none: 'None',
    onlyPref: 'Only list these languages',
    onlyPrefText: 'If none are available, every language is listed.',
    moreLangs: n => `Other languages (${n})…`,
    prefSaved: 'Settings saved',
    noSubsTitle: 'No captions',
    noSubsText: 'This video has no captions. The extension does not transcribe audio.',
    errorTitle: 'Something went wrong',
    errPrefix: 'Error: ',
    errors: { NO_BRIDGE: 'reload the tab', TIMEOUT: 'page did not respond', NO_TRACK: 'caption track not found', EMPTY: 'captions came back empty, play the video once and retry', NOT_LOADED: 'video not loaded', NOT_VIDEO: 'not a video page', NO_RESPONSE: 'no response', UNKNOWN_CMD: 'unknown command' }
  }
};

const main = document.getElementById('main');
const foot = document.getElementById('foot');
const hint = document.getElementById('hint');
const refreshBtn = document.getElementById('refresh');
const gearBtn = document.getElementById('gear');
let beforeSettings = null;

const store = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};

let lang = 'en';
let tab = null;
let lastRender = null;
let format = FORMATS.includes(store.get('format')) ? store.get('format') : 'txt';
let aiMode = store.get('aiMode') !== '0';
let pickedTrack = null;
let showAll = false;

function loadPrefs() {
  try {
    const v = JSON.parse(store.get('prefs') || 'null');
    if (v && Array.isArray(v.langs)) return { langs: v.langs.filter(l => LANGS.includes(l)).slice(0, 3), only: v.only !== false };
  } catch (e) {}
  return null;
}
let prefs = loadPrefs();
const savePrefs = () => store.set('prefs', JSON.stringify(prefs));
const base = code => String(code || '').split('-')[0].toLowerCase();
const langName = code => {
  try { return new Intl.DisplayNames([lang], { type: 'language' }).of(code); } catch (e) { return code; }
};

const T = () => I18N[lang];
const errText = e => T().errors[e] || e;

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

function icon(path) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('fill', 'none');
  s.setAttribute('stroke', 'currentColor');
  s.setAttribute('stroke-width', '2.2');
  s.setAttribute('stroke-linecap', 'round');
  s.setAttribute('stroke-linejoin', 'round');
  s.classList.add('ic');
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', path);
  s.appendChild(p);
  return s;
}

function setLang(l) {
  lang = I18N[l] ? l : 'en';
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
  refreshBtn.textContent = T().refresh;
  store.set('lang', lang);
}

function message(title, text, btnLabel, onClick) {
  main.innerHTML = '';
  const m = el('div', 'msg');
  m.appendChild(el('b', null, title));
  m.appendChild(document.createTextNode(text));
  if (btnLabel) {
    const btn = el('button', null, btnLabel);
    btn.addEventListener('click', onClick);
    m.appendChild(document.createElement('br'));
    m.appendChild(btn);
  }
  main.appendChild(m);
}

function skeleton() {
  main.innerHTML = '<div class="skel t"></div><div class="skel l"></div><div class="skel l"></div>';
}

async function findTab() {
  const [active] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (active && SITE.test.test(active.url || '')) return active;
  const tabs = await chrome.tabs.query({ url: SITE.pattern });
  const videos = tabs.filter(t => /\/(watch|shorts\/|live\/)/.test(t.url || ''));
  (videos.length ? videos : tabs).sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0));
  return (videos.length ? videos : tabs)[0] || null;
}

function send(cmd, args) {
  return new Promise(resolve => {
    chrome.tabs.sendMessage(tab.id, { tsv: true, cmd, args }, res => {
      if (chrome.runtime.lastError) resolve({ error: 'NO_BRIDGE' });
      else resolve(res || { error: 'NO_RESPONSE' });
    });
  });
}

function clock(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const z = n => String(n).padStart(2, '0');
  return h ? `${h}:${z(m)}:${z(s)}` : `${m}:${z(s)}`;
}

function stamp(ms, sep) {
  const z = (n, w = 2) => String(n).padStart(w, '0');
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return `${z(h)}:${z(m)}:${z(s)}${sep}${z(ms % 1000, 3)}`;
}

function render_srt(cues) {
  return cues.map((c, i) => `${i + 1}\n${stamp(c.start, ',')} --> ${stamp(c.end, ',')}\n${c.text}\n`).join('\n');
}

function render_vtt(cues) {
  return 'WEBVTT\n\n' + cues.map(c => `${stamp(c.start, '.')} --> ${stamp(c.end, '.')}\n${c.text}\n`).join('\n');
}

function render_txt(cues, meta, sep = '\n') {
  const head = [meta.title, `https://www.youtube.com/watch?v=${meta.id}`, `${meta.lang}${meta.auto ? ' (auto)' : ''}`, ''].join('\n');
  return head + '\n' + cues.map(c => `[${clock(c.start / 1000)}] ${c.text}`).join(sep) + '\n';
}

const RENDER = { srt: render_srt, vtt: render_vtt, txt: render_txt };

const FILLERS = new Set(['o', 'a', 'ı', 'i', 'e', 'ah', 'oh', 'eh', 'uh', 'um', 'hm', 'hmm', 'mm', 'hı', 'ıı', 'ee', 'aa', 'oo', 'ha', 'yo']);

function clean(cues) {
  const out = [];
  for (const c of cues) {
    const text = c.text.replace(/\[[^\]]*\]|\([^)]*\)|[♪♫]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    if (!text) continue;
    const words = text.toLowerCase().replace(/[.,!?…]/g, '').split(/\s+/).filter(Boolean);
    if (!words.length || (words.length <= 3 && words.every(w => FILLERS.has(w)))) continue;
    out.push({ start: c.start, end: c.end, text });
  }
  return out;
}

const JOINERS = new Set(['bir', 'bu', 'şu', 'o', 've', 'ile', 'ama', 'çünkü', 'de', 'da', 'ki', 'için', 'gibi', 'en', 'çok', 'daha', 'the', 'a', 'an', 'and', 'of', 'to', 'in', 'on', 'for', 'with', 'but', 'or', 'is', 'are', 'that']);

function paragraphs(cues, min = 25000, max = 40000, target = 30000) {
  const n = cues.length;
  const out = [];
  const pauseOf = k => cues[k].pause != null ? cues[k].pause : (k + 1 < n ? cues[k + 1].start - cues[k].start : 0);
  const words = k => cues[k].text.trim().split(/\s+/);
  const score = k => {
    const cur = words(k);
    const nxt = k + 1 < n ? words(k + 1) : [''];
    const last = cur[cur.length - 1];
    const first = nxt[0];
    const lastLow = last.toLocaleLowerCase().replace(/[.,!?…"')\]]/g, '');
    let sc = Math.min(pauseOf(k), 3000) * 0.3;
    if (/[.!?…]["')\]]?$/.test(last)) sc += 3000;
    if (/^[A-ZÇĞİÖŞÜ][a-zçğıöşü]+$/.test(first.replace(/[,.!?…]$/, ''))) sc += 2500;
    if (JOINERS.has(lastLow)) sc -= 3000;
    if (/[-+=/*^]$/.test(last) || /^[-+=/*^]/.test(first)) sc -= 6000;
    if (last.length <= 1 || /^\d/.test(last)) sc -= 2000;
    if (first.length <= 1 || /^\d/.test(first)) sc -= 2000;
    return sc;
  };
  let p = 0;
  while (p < n) {
    const t0 = cues[p].start;
    let k = n - 1;
    if (n - 1 > p && cues[n - 1].start - t0 > max) {
      let best = -1, bestScore = -Infinity, fallback = -1;
      for (let j = p; j < n - 1; j++) {
        const next = cues[j + 1].start - t0;
        if (next > max) break;
        if (fallback === -1 && next >= target) fallback = j;
        if (next >= min) {
          const sc = score(j);
          if (sc > bestScore) { bestScore = sc; best = j; }
        }
      }
      k = best !== -1 ? best : (fallback !== -1 ? fallback : p);
    }
    const group = cues.slice(p, k + 1);
    out.push({ start: group[0].start, end: group[group.length - 1].end, text: group.map(c => c.text).join(' ') });
    p = k + 1;
  }
  return out;
}

function build(cues, meta) {
  let list = aiMode ? clean(cues) : cues;
  if (aiMode && format === 'txt') {
    list = paragraphs(list);
    return { text: render_txt(list, meta, '\n\n'), count: list.length };
  }
  return { text: RENDER[format](list, meta), count: list.length };
}

function fileName(meta, ext) {
  const base = String(meta.title || meta.id).replace(/[\\/:*?"<>|\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 80) || meta.id;
  return `${base} [${meta.id}] ${meta.lang}${meta.auto ? '-auto' : ''}.${ext}`;
}

function save(text, name) {
  const href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = href;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(href), 60000);
}

function prefRank(t) {
  const i = prefs.langs.indexOf(base(t.lang));
  return i === -1 ? 99 : i;
}

function sortTracks(tracks) {
  return tracks.slice().sort((a, b) => prefRank(a) - prefRank(b) || (a.auto - b.auto) || a.name.localeCompare(b.name));
}

function defaultTrack(tracks, saved) {
  if (saved != null && tracks.some(t => t.index === saved)) return saved;
  const sorted = sortTracks(tracks);
  if (prefRank(sorted[0]) < 99) return sorted[0].index;
  const manual = sorted.filter(t => !t.auto);
  return (manual[0] || sorted[0]).index;
}

function videoCard(v) {
  const t = T();
  main.innerHTML = '';
  const box = el('div', 'video');
  const th = el('div', 'thumb');
  const img = el('img');
  img.src = v.thumb;
  img.alt = '';
  th.appendChild(img);
  th.appendChild(el('div', 'shade'));
  if (v.seconds) th.appendChild(el('span', 'dur', clock(v.seconds)));
  box.appendChild(th);
  const meta = el('div', 'meta');
  meta.appendChild(el('div', 'title', v.title));
  meta.appendChild(el('div', 'author', v.author));
  box.appendChild(meta);
  main.appendChild(box);

  if (!v.tracks.length) {
    const m = el('div', 'msg');
    m.style.marginTop = '12px';
    m.appendChild(el('b', null, t.noSubsTitle));
    m.appendChild(document.createTextNode(t.noSubsText));
    main.appendChild(m);
    return;
  }

  pickedTrack = defaultTrack(v.tracks, pickedTrack);
  const f1 = el('div', 'field');
  f1.appendChild(el('span', 'label', t.language));
  const wrap = el('div', 'select');
  const sel = el('select');
  const sorted = sortTracks(v.tracks);
  const preferred = sorted.filter(tr => prefRank(tr) < 99);
  const restricted = prefs.only && preferred.length && !showAll && preferred.some(tr => tr.index === pickedTrack);
  const shown = restricted ? preferred : sorted;
  shown.forEach(tr => {
    const o = el('option', null, tr.auto ? `${tr.name} · ${t.auto}` : tr.name);
    o.value = String(tr.index);
    if (tr.index === pickedTrack) o.selected = true;
    sel.appendChild(o);
  });
  if (restricted && sorted.length > preferred.length) {
    const o = el('option', null, t.moreLangs(sorted.length - preferred.length));
    o.value = 'all';
    sel.appendChild(o);
  }
  sel.addEventListener('change', () => {
    if (sel.value === 'all') { showAll = true; return videoCard(v); }
    pickedTrack = Number(sel.value);
  });
  wrap.appendChild(sel);
  f1.appendChild(wrap);
  main.appendChild(f1);

  const f2 = el('div', 'field');
  f2.appendChild(el('span', 'label', t.format));
  const seg = el('div', 'seg');
  seg.setAttribute('role', 'group');
  seg.appendChild(el('span', 'pill'));
  const fh = el('div', 'hintline', t.fmtHint[format]);
  FORMATS.forEach((f, i) => {
    const b = el('button', null, f.toUpperCase());
    b.setAttribute('aria-pressed', String(f === format));
    b.addEventListener('pointerdown', () => {
      format = f;
      store.set('format', f);
      seg.dataset.i = String(i);
      seg.querySelectorAll('button').forEach((x, j) => x.setAttribute('aria-pressed', String(j === i)));
      fh.textContent = t.fmtHint[f];
    });
    seg.appendChild(b);
  });
  seg.dataset.i = String(FORMATS.indexOf(format));
  f2.appendChild(seg);
  f2.appendChild(fh);
  main.appendChild(f2);

  const ai = el('label', 'ai');
  const aiTxt = el('span', 'set-tt');
  const aiB = el('b');
  aiB.appendChild(document.createTextNode(t.aiTitle));
  aiTxt.appendChild(aiB);
  const aiSub = el('span', null, t.aiText[aiMode ? 'on' : 'off']);
  aiTxt.appendChild(aiSub);
  const aiSw = el('input');
  aiSw.type = 'checkbox';
  aiSw.className = 'switch';
  aiSw.checked = aiMode;
  aiSw.addEventListener('change', () => {
    aiMode = aiSw.checked;
    store.set('aiMode', aiMode ? '1' : '0');
    aiSub.textContent = t.aiText[aiMode ? 'on' : 'off'];
  });
  ai.appendChild(aiTxt);
  ai.appendChild(aiSw);
  main.appendChild(ai);

  const act = el('div', 'actions');
  const dl = el('button', 'btn primary');
  dl.appendChild(icon('M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14'));
  dl.appendChild(el('span', null, t.download));
  const cp = el('button', 'btn ghost');
  cp.appendChild(icon('M9 9h10v10H9zM5 15V5h10'));
  cp.appendChild(el('span', null, t.copy));
  act.appendChild(dl);
  act.appendChild(cp);
  main.appendChild(act);

  const run = async (btn, okLabel, finish) => {
    if (btn.dataset.s === 'busy') return;
    const label = btn.querySelector('span');
    const orig = label.textContent;
    btn.dataset.s = 'busy';
    foot.textContent = t.working;
    const res = await send('cues', { index: pickedTrack });
    if (res.error) {
      btn.dataset.s = 'err';
      foot.textContent = t.errPrefix + errText(res.error);
    } else {
      const built = build(res.cues, res);
      try {
        await finish(built.text, res);
        btn.dataset.s = 'ok';
        label.textContent = okLabel;
        foot.textContent = format === 'txt' || btn === cp ? t.lines(built.count) : fileName(res, format);
      } catch (e) {
        btn.dataset.s = 'err';
        foot.textContent = t.errPrefix + (e.message || e);
      }
    }
    setTimeout(() => { delete btn.dataset.s; label.textContent = orig; }, 2200);
  };

  dl.addEventListener('click', () => run(dl, t.saved, (text, res) => save(text, fileName(res, format))));
  cp.addEventListener('click', () => run(cp, t.copied, text => navigator.clipboard.writeText(text)));
}

function settingsView() {
  const t = T();
  main.innerHTML = '';
  const box = el('div', 'settings');
  box.appendChild(el('div', 'set-title', t.prefTitle));
  box.appendChild(el('div', 'set-text', t.prefText));
  const selects = [];
  for (let i = 0; i < 3; i++) {
    const row = el('label', 'set-row');
    row.appendChild(el('span', 'set-n', t.prefSlot(i + 1)));
    const wrap = el('div', 'select');
    const sel = el('select');
    const none = el('option', null, t.none);
    none.value = '';
    sel.appendChild(none);
    LANGS.slice().sort((a, b) => langName(a).localeCompare(langName(b), lang)).forEach(code => {
      const o = el('option', null, langName(code));
      o.value = code;
      sel.appendChild(o);
    });
    sel.value = prefs.langs[i] || '';
    sel.addEventListener('change', () => {
      const vals = selects.map(x => x.value).filter(Boolean);
      prefs.langs = vals.filter((x, j) => vals.indexOf(x) === j).slice(0, 3);
      savePrefs();
      selects.forEach((x, j) => { x.value = prefs.langs[j] || ''; });
      pickedTrack = null;
      showAll = false;
      foot.textContent = t.prefSaved;
    });
    selects.push(sel);
    wrap.appendChild(sel);
    row.appendChild(wrap);
    box.appendChild(row);
  }
  const tog = el('label', 'set-toggle');
  const txt = el('span', 'set-tt');
  txt.appendChild(el('b', null, t.onlyPref));
  txt.appendChild(el('span', null, t.onlyPrefText));
  const sw = el('input');
  sw.type = 'checkbox';
  sw.className = 'switch';
  sw.checked = prefs.only;
  sw.addEventListener('change', () => {
    prefs.only = sw.checked;
    savePrefs();
    showAll = false;
    foot.textContent = t.prefSaved;
  });
  tog.appendChild(txt);
  tog.appendChild(sw);
  box.appendChild(tog);

  const sec = el('div', 'set-sec');
  sec.appendChild(el('div', 'set-title', t.theme));
  const ts = el('div', 'theme-seg');
  const current = store.get('theme') || 'system';
  ['system', 'light', 'dark'].forEach(k => {
    const b = el('button', null, t.themes[k]);
    b.setAttribute('aria-pressed', String(k === current));
    b.addEventListener('click', () => {
      store.set('theme', k);
      if (k === 'system') delete document.documentElement.dataset.theme;
      else document.documentElement.dataset.theme = k;
      ts.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      foot.textContent = t.prefSaved;
    });
    ts.appendChild(b);
  });
  sec.appendChild(ts);
  box.appendChild(sec);
  main.appendChild(box);
}

function render(state) {
  lastRender = state;
  const t = T();
  hint.textContent = state.type === 'settings' ? t.settings : (state.hint ? t[state.hint] : t.current);
  refreshBtn.hidden = state.type === 'settings';
  gearBtn.setAttribute('aria-pressed', String(state.type === 'settings'));
  gearBtn.title = state.type === 'settings' ? t.back : t.settings;
  switch (state.type) {
    case 'noTab':
      return message(t.noTabTitle, t.noTabText, t.open, () => chrome.tabs.create({ url: SITE.home }));
    case 'notReady':
      return message(t.notReadyTitle, t.notReadyText, t.reloadTab, async () => {
        await chrome.tabs.reload(tab.id);
        render({ type: 'reloaded', hint: state.hint });
      });
    case 'reloaded':
      return message(t.reloadedTitle, t.reloadedText);
    case 'notVideo':
      return message(t.notVideoTitle, t.notVideoText);
    case 'loading':
      return message(t.loadingTitle, t.loadingText);
    case 'error':
      return message(t.errorTitle, errText(state.error));
    case 'video':
      return videoCard(state.video);
    case 'settings':
      return settingsView();
  }
}

async function load() {
  foot.textContent = '';
  skeleton();
  tab = await findTab();
  if (!tab) return render({ type: 'noTab' });
  const h = tab.active ? 'current' : 'other';
  const res = await send('info');
  if (res.error === 'NO_BRIDGE') return render({ type: 'notReady', hint: h });
  if (res.error === 'NOT_VIDEO') return render({ type: 'notVideo', hint: h });
  if (res.error === 'NOT_LOADED') return render({ type: 'loading', hint: h });
  if (res.error) return render({ type: 'error', error: res.error, hint: h });
  if (lastRender && lastRender.video && lastRender.video.id !== res.id) pickedTrack = null;
  render({ type: 'video', video: res, hint: h });
}

document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.l === lang) return;
  setLang(b.dataset.l);
  foot.textContent = '';
  if (lastRender) render(lastRender);
}));
refreshBtn.addEventListener('click', load);
gearBtn.addEventListener('click', () => {
  if (lastRender && lastRender.type === 'settings') {
    foot.textContent = '';
    if (beforeSettings && beforeSettings.type === 'video') render(beforeSettings);
    else load();
  } else {
    beforeSettings = lastRender;
    render({ type: 'settings' });
  }
});

(() => {
  const ui = (chrome.i18n && chrome.i18n.getUILanguage && chrome.i18n.getUILanguage()) || navigator.language || 'en';
  setLang(store.get('lang') || (/^tr/i.test(ui) ? 'tr' : 'en'));
  if (!prefs) {
    const first = LANGS.includes(base(ui)) ? base(ui) : 'en';
    prefs = { langs: first === 'en' ? ['en'] : [first, 'en'], only: true };
    savePrefs();
  }
  load();
})();
