(() => {
  'use strict';

  const bootEl = document.getElementById('vd-boot');
  const bootLog = document.getElementById('vd-boot-log');
  const bootFill = document.getElementById('vd-boot-fill');
  const bootSkip = document.getElementById('vd-boot-skip');
  const iconsHost = document.getElementById('vd-icons');
  const winHost = document.getElementById('vd-windows');
  const taskList = document.getElementById('vd-task-list');
  const startBtn = document.getElementById('vd-start-btn');
  const startMenu = document.getElementById('vd-start-menu');
  const viewport = document.getElementById('vd-viewport');
  const resSelect = document.getElementById('vd-res-select');
  const resReadout = document.getElementById('vd-res-readout');
  const bgInput = document.getElementById('vd-bg-input');
  const bgVideo = document.getElementById('vd-bg-video');
  const bgImg = document.getElementById('vd-bg-img');
  const volSlider = document.getElementById('vd-vol');
  const conkyEl = document.getElementById('vd-conky');

  const isMobile = () => (window.innerWidth || 1280) <= 768;
  const el = (tag, attrs, children) => {
    const n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        const v = attrs[k];
        if (k === 'text') n.textContent = v;
        else if (k === 'className') n.className = v;
        else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2).toLowerCase(), v);
        else if (v !== undefined && v !== null) n.setAttribute(k, String(v));
      });
    }
    if (Array.isArray(children)) children.forEach((c) => { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  };

  /* ── 1. Fast Snappy Boot Sequence ─────────────────────────────── */
  const BOOT_LINES = [
    '[  0.000] CyberDeckOS PROFESSIONAL v2.2 // Virtual Display Monitor-01',
    '[  0.140] Detecting device profile (Desktop / Mobile / WebOS / Linux)... [OK]',
    '[  0.290] Mounting holographic app compositor & touch window manager... [OK]',
    '[  0.450] Starting Lower-Third International Web Radio Stream HUD... [OK]',
    '[  0.610] Initializing CyberShell, Net Scanner, Public CCTV & CyberWorld 3D... [OK]',
    '[  0.780] CyberDeckOS Virtual Screen Display READY.'
  ];
  let bootDone = false;
  function finishBoot() {
    if (bootDone) return;
    bootDone = true;
    if (bootEl) bootEl.classList.add('is-hidden');
  }
  if (bootSkip) bootSkip.addEventListener('click', finishBoot);
  (function runBoot() {
    let i = 0;
    const t = setInterval(() => {
      if (bootDone) { clearInterval(t); return; }
      if (i < BOOT_LINES.length) {
        if (bootLog) bootLog.textContent += BOOT_LINES[i] + '\n';
        if (bootFill) bootFill.style.width = `${Math.round(((i + 1) / BOOT_LINES.length) * 100)}%`;
        i++;
      } else {
        clearInterval(t);
        setTimeout(finishBoot, 180);
      }
    }, 160);
  })();

  /* ── 2. Lower-Third International Web Radio Engine (SpoofingBrowser Style!) ── */
  const RADIO_MIRRORS = [
    'https://de1.api.radio-browser.info',
    'https://fi1.api.radio-browser.info',
    'https://at1.api.radio-browser.info'
  ];
  const SEED_STATIONS = [
    { name: 'Wish 107.5 FM Manila', country: 'Philippines', cc: 'PH', codec: 'MP3', br: 128, url: 'https://stream.wish1075.com/stream' },
    { name: '96.3 Easy Rock Manila', country: 'Philippines', cc: 'PH', codec: 'MP3', br: 128, url: 'https://easyrock.radioca.st/stream' },
    { name: 'Love Radio 90.7 Manila', country: 'Philippines', cc: 'PH', codec: 'MP3', br: 128, url: 'https://loveradio.radioca.st/stream' },
    { name: 'SomaFM DEF CON Radio', country: 'United States', cc: 'US', codec: 'MP3', br: 128, url: 'https://ice2.somafm.com/defcon-128-mp3' },
    { name: 'SomaFM Groove Salad', country: 'United States', cc: 'US', codec: 'MP3', br: 128, url: 'https://ice2.somafm.com/groovesalad-128-mp3' },
    { name: 'SomaFM Vaporwaves Synth', country: 'United States', cc: 'US', codec: 'MP3', br: 128, url: 'https://ice2.somafm.com/vaporwaves-128-mp3' },
    { name: 'J-Pop Sakura 17 Tokyo', country: 'Japan', cc: 'JP', codec: 'MP3', br: 128, url: 'https://igor.torontocast.com:1710/;' },
    { name: 'Shonan Beach FM 78.9', country: 'Japan', cc: 'JP', codec: 'AAC', br: 128, url: 'https://shonanbeachfm.out.airtime.pro/shonanbeachfm_a' },
    { name: 'BBC World Service News', country: 'United Kingdom', cc: 'GB', codec: 'MP3', br: 96, url: 'https://stream.live.vc.bbcmedia.co.uk/bbc_world_service' },
    { name: 'FIP Radio France', country: 'France', cc: 'FR', codec: 'MP3', br: 128, url: 'https://icecast.radiofrance.fr/fip-midfi.mp3' },
    { name: 'Radio Swiss Jazz', country: 'Switzerland', cc: 'CH', codec: 'MP3', br: 128, url: 'https://stream.srg-ssr.ch/m/rsj/mp3_128' },
    { name: 'Deutschlandfunk News', country: 'Germany', cc: 'DE', codec: 'MP3', br: 128, url: 'https://st01.sslstream.dlf.de/dlf/01/128/mp3/stream.mp3' }
  ];
  const QUICK_CC = [['ALL', '🌐 ALL'], ['PH', 'PH'], ['JP', 'JP'], ['US', 'US'], ['GB', 'UK'], ['SG', 'SG'], ['KR', 'KR'], ['FR', 'FR'], ['DE', 'DE'], ['AU', 'AU']];

  const radioHud = document.getElementById('vd-radio-hud');
  const radioNowEl = document.getElementById('vd-radio-now');
  const radioSubEl = document.getElementById('vd-radio-sub');
  const radioPillEl = document.getElementById('vd-radio-pill');
  const radioPlayBtn = document.getElementById('vd-radio-play');
  const radioExpandBtn = document.getElementById('vd-radio-expand');
  const radioChipsEl = document.getElementById('vd-radio-chips');
  const radioListEl = document.getElementById('vd-radio-list');
  const radioSearchIn = document.getElementById('vd-radio-search');
  const radioStatEl = document.getElementById('vd-radio-stat');

  const radioAudio = new Audio();
  radioAudio.preload = 'none';
  radioAudio.volume = 0.75;
  const radioState = {
    visible: false, expanded: false, cc: 'ALL', stations: SEED_STATIONS.slice(),
    idx: 0, current: SEED_STATIONS[0], playing: false, status: 'READY · TAP PLAY', fails: 0
  };

  function syncRadioHeader() {
    const st = radioState.current || SEED_STATIONS[0];
    if (radioHud) radioHud.classList.toggle('is-playing', radioState.playing);
    if (radioNowEl) radioNowEl.textContent = st.name;
    if (radioSubEl) radioSubEl.textContent = `${st.country} (${st.cc}) · ${st.codec} ${st.br}k · ${radioState.status}`;
    if (radioPillEl) radioPillEl.textContent = radioState.playing ? '● ON AIR' : '○ STANDBY';
    if (radioPlayBtn) radioPlayBtn.textContent = radioState.playing ? '⏸ PAUSE' : '▶ PLAY';
    if (radioExpandBtn) radioExpandBtn.textContent = radioState.expanded ? '▾ COLLAPSE' : `▴ STATIONS (${radioState.stations.length})`;
    if (radioStatEl) radioStatEl.textContent = radioState.playing ? `ON AIR (${st.cc})` : 'STANDBY';
  }

  function renderRadioList() {
    if (!radioListEl) return;
    radioListEl.textContent = '';
    radioState.stations.forEach((st, idx) => {
      const isAct = radioState.current && radioState.current.url === st.url;
      radioListEl.appendChild(
        el('div', {
          className: `vd-radio-row${isAct ? ' is-active' : ''}`,
          onClick: () => playRadioStation(st, idx)
        }, [
          el('div', {}, [
            el('div', { text: `📻 ${st.name}` }),
            el('div', { text: `${st.country} [${st.cc}] · ${st.codec} ${st.br}k` })
          ]),
          el('span', { className: 'vd-btn vd-btn--ok', text: isAct && radioState.playing ? '🔊 LIVE' : '▶' })
        ])
      );
    });
    syncRadioHeader();
  }

  function playRadioStation(st, idx) {
    if (!st || !st.url) return;
    radioState.current = st;
    if (typeof idx === 'number') radioState.idx = idx;
    radioState.status = 'TUNING LIVE STREAM...';
    syncRadioHeader();
    radioAudio.src = st.url;
    radioAudio.play().then(() => {
      radioState.playing = true;
      radioState.fails = 0;
      radioState.status = 'ON AIR · LIVE STREAMING';
      renderRadioList();
    }).catch(() => {
      radioState.playing = false;
      radioState.status = 'STREAM RETRYING NEXT...';
      syncRadioHeader();
      radioState.fails += 1;
      if (radioState.fails <= 3 && radioState.stations.length > 1) {
        const next = (radioState.idx + 1) % radioState.stations.length;
        setTimeout(() => playRadioStation(radioState.stations[next], next), 500);
      }
    });
  }

  radioAudio.addEventListener('error', () => {
    if (!radioState.playing) return;
    radioState.playing = false;
    radioState.fails += 1;
    if (radioState.fails <= 3 && radioState.stations.length > 1) {
      const next = (radioState.idx + 1) % radioState.stations.length;
      playRadioStation(radioState.stations[next], next);
    } else {
      radioState.status = 'STREAM OFFLINE · PICK ANOTHER';
      syncRadioHeader();
    }
  });

  async function fetchRadioStations(cc, query) {
    radioState.cc = cc || 'ALL';
    radioState.status = 'SCANNING LIVE RADIO DIRECTORY...';
    syncRadioHeader();
    const path = query && query.length >= 2
      ? `/json/stations/search?name=${encodeURIComponent(query)}&hidebroken=true&order=clickcount&reverse=true&limit=28`
      : (radioState.cc === 'ALL'
        ? '/json/stations/topclick/28?hidebroken=true'
        : `/json/stations/bycountrycodeexact/${encodeURIComponent(radioState.cc)}?hidebroken=true&order=clickcount&reverse=true&limit=28`);
    let rows = [];
    for (let i = 0; i < RADIO_MIRRORS.length; i += 1) {
      try {
        const r = await fetch(RADIO_MIRRORS[i] + path);
        if (r.ok) { rows = await r.json(); break; }
      } catch (_e) { /* next mirror */ }
    }
    const mapped = (Array.isArray(rows) ? rows : [])
      .filter((s) => s && (s.url_resolved || s.url) && /^https?:\/\//i.test(s.url_resolved || s.url))
      .map((s) => ({
        name: String(s.name || 'Live Radio').trim().slice(0, 48),
        country: String(s.country || radioState.cc).trim(),
        cc: String(s.countrycode || radioState.cc || 'GL').toUpperCase().slice(0, 2),
        codec: String(s.codec || 'MP3').toUpperCase().slice(0, 6),
        br: Number(s.bitrate || 128) || 128,
        url: String(s.url_resolved || s.url).trim()
      }));
    const seeds = radioState.cc === 'ALL' ? SEED_STATIONS : SEED_STATIONS.filter((x) => x.cc === radioState.cc);
    radioState.stations = mapped.length ? [...seeds, ...mapped.filter((m) => !seeds.some((s) => s.url === m.url))].slice(0, 36) : (seeds.length ? seeds : SEED_STATIONS);
    radioState.status = `${radioState.stations.length} LIVE STATIONS READY`;
    renderRadioList();
  }

  function toggleRadioHud(forceVis) {
    radioState.visible = typeof forceVis === 'boolean' ? forceVis : !radioState.visible;
    if (radioHud) radioHud.classList.toggle('is-dock-hidden', !radioState.visible);
    document.getElementById('vd-radio-toggle')?.classList.toggle('is-active', radioState.visible);
    if (radioState.visible && radioState.stations.length <= SEED_STATIONS.length) {
      fetchRadioStations(radioState.cc, '');
    }
  }

  QUICK_CC.forEach(([cc, lbl]) => {
    radioChipsEl?.appendChild(el('button', {
      type: 'button',
      className: `vd-btn${cc === 'ALL' ? ' is-active' : ''}`,
      text: lbl,
      onClick: (ev) => {
        radioChipsEl.querySelectorAll('button').forEach((b) => b.classList.remove('is-active'));
        ev.currentTarget.classList.add('is-active');
        fetchRadioStations(cc, '');
      }
    }));
  });
  document.getElementById('vd-radio-toggle')?.addEventListener('click', () => toggleRadioHud());
  document.getElementById('vd-radio-hide')?.addEventListener('click', () => toggleRadioHud(false));
  radioExpandBtn?.addEventListener('click', () => {
    radioState.expanded = !radioState.expanded;
    radioHud?.classList.toggle('is-expanded', radioState.expanded);
    syncRadioHeader();
  });
  radioPlayBtn?.addEventListener('click', () => {
    if (radioState.playing) {
      radioAudio.pause();
      radioState.playing = false;
      radioState.status = 'PAUSED';
      renderRadioList();
    } else {
      playRadioStation(radioState.current || radioState.stations[0], radioState.idx);
    }
  });
  document.getElementById('vd-radio-stop')?.addEventListener('click', () => {
    radioAudio.pause();
    radioAudio.removeAttribute('src');
    radioState.playing = false;
    radioState.status = 'STOPPED';
    renderRadioList();
  });
  document.getElementById('vd-radio-prev')?.addEventListener('click', () => {
    const prev = (radioState.idx - 1 + radioState.stations.length) % radioState.stations.length;
    playRadioStation(radioState.stations[prev], prev);
  });
  document.getElementById('vd-radio-next')?.addEventListener('click', () => {
    const next = (radioState.idx + 1) % radioState.stations.length;
    playRadioStation(radioState.stations[next], next);
  });
  document.getElementById('vd-radio-search-go')?.addEventListener('click', () => fetchRadioStations(radioState.cc, radioSearchIn?.value || ''));
  radioSearchIn?.addEventListener('keydown', (e) => { if (e.key === 'Enter') fetchRadioStations(radioState.cc, radioSearchIn.value); });
  volSlider?.addEventListener('input', () => { radioAudio.volume = Math.max(0, Math.min(1, Number(volSlider.value) / 100)); });
  renderRadioList();

  /* ── 3. Safe Arithmetic Evaluator (ZERO eval!) ─────────────────── */
  function safeCalc(raw) {
    const s = String(raw || '').replace(/\s+/g, '');
    if (!s || !/^[0-9+\-*/().^]+$/.test(s)) return 'Invalid expression';
    const tokens = s.match(/\d+(?:\.\d+)?|[+\-*/()^]/g) || [];
    let pos = 0;
    const parseExpr = () => {
      let left = parseTerm();
      while (tokens[pos] === '+' || tokens[pos] === '-') {
        const op = tokens[pos++];
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    };
    const parseTerm = () => {
      let left = parsePow();
      while (tokens[pos] === '*' || tokens[pos] === '/') {
        const op = tokens[pos++];
        const right = parsePow();
        left = op === '*' ? left * right : left / right;
      }
      return left;
    };
    const parsePow = () => {
      let left = parseUnary();
      if (tokens[pos] === '^') { pos++; left = Math.pow(left, parsePow()); }
      return left;
    };
    const parseUnary = () => {
      if (tokens[pos] === '-') { pos++; return -parseUnary(); }
      if (tokens[pos] === '(') { pos++; const v = parseExpr(); if (tokens[pos] === ')') pos++; return v; }
      return Number(tokens[pos++]);
    };
    const res = parseExpr();
    return Number.isFinite(res) ? String(Math.round(res * 1e10) / 1e10) : 'Error';
  }

  /* ── 4. Smart CyberWorld URL Resolver (Local 8765 -> GitHub Pages) ── */
  let resolvedWorldUrl = 'https://futuristicsoftwares.github.io/index.html?open=world';

  fetch('http://127.0.0.1:8765/api/public/deck-manifest')
    .then((r) => {
      if (!r.ok) throw new Error('offline');
      resolvedWorldUrl = 'http://127.0.0.1:8765/index.html?open=world';
      const ws = document.getElementById('vd-world-stat');
      if (ws) ws.textContent = 'LOCAL 8765';
    })
    .catch(() => {
      const ws = document.getElementById('vd-world-stat');
      if (ws) ws.textContent = 'CLOUD LIVE';
    });

  /* ── 5. All 13 Fast Native-Quality Built-In Virtual Apps ────────── */
  const APPS = [
    { id: 'world', label: 'CyberWorld 3D', icon: '◎', kind: 'world' },
    { id: 'localai', label: 'Local AI', icon: '★', kind: 'localai' },
    { id: 'radio', label: 'Intl WebRadio', icon: '📻', kind: 'radio' },
    { id: 'terminal', label: 'CyberShell', icon: '>_', kind: 'terminal' },
    { id: 'netscan', label: 'Net Scanner', icon: '⚡', kind: 'netscan' },
    { id: 'cctv', label: 'Public CCTV', icon: '◉', kind: 'cctv' },
    { id: 'notes', label: 'CyberPad', icon: '▤', kind: 'notes' },
    { id: 'calc', label: 'Sci-Calc', icon: '∑', kind: 'calc' },
    { id: 'keyboard', label: 'RGB Keyboard', icon: '⌨', kind: 'keyboard' },
    { id: 'sysmon', label: 'SysMon HUD', icon: '∿', kind: 'sysmon' },
    { id: 'spoofing', label: 'SpoofingBrowser', icon: '◈', kind: 'iframe', url: 'https://spoofingbrowser.vercel.app/' },
    { id: 'portal', label: 'PinoyUnknown', icon: '✦', kind: 'iframe', url: 'https://pinoyunknown.github.io/' },
    { id: 'updater', label: 'GitHub Sync', icon: '↻', kind: 'updater' }
  ];

  async function askBuiltInOllama(promptText) {
    const base = 'http://127.0.0.1:11434';
    let model = 'qwen2.5:0.5b';
    try {
      const tagRes = await fetch(`${base}/api/tags`);
      if (tagRes.ok) {
        const tagData = await tagRes.json();
        const names = (tagData.models || []).map((m) => m.name).filter(Boolean);
        if (names.length) model = names.includes('qwen2.5:0.5b') ? 'qwen2.5:0.5b' : names[0];
      }
    } catch (_e) { /* use default */ }
    const res = await fetch(`${base}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: 'You are CyberDeckOS Built-In Local AI Assistant running locally via Ollama. Answer clearly and concisely.' },
          { role: 'user', content: promptText }
        ],
        stream: false,
        options: { temperature: 0.6, num_predict: 420 }
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return { model, reply: String((data.message && data.message.content) || data.response || '(empty response)').trim() };
  }

  let zTop = 12;
  let winCount = 0;
  let lastFocusedInput = null;
  document.addEventListener('focusin', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) lastFocusedInput = e.target;
  });

  function buildAppContent(app, body) {
    if (app.kind === 'world' || app.kind === 'iframe') {
      body.style.padding = '0';
      body.style.gap = '0';
      const targetUrl = app.kind === 'world' ? resolvedWorldUrl : app.url;
      const frame = el('iframe', {
        className: 'vd-win__frame',
        src: targetUrl,
        title: app.label,
        referrerpolicy: 'no-referrer',
        allow: 'fullscreen; autoplay; geolocation'
      });
      const urlLbl = el('span', { text: targetUrl, style: 'font-size:9.5px;color:#7ecae6;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;' });
      const toolbar = el('div', {
        style: 'display:flex;align-items:center;gap:5px;padding:4px 7px;background:#040d1b;border-bottom:1px solid rgba(56,236,255,0.28);'
      }, [
        urlLbl,
        el('button', { type: 'button', className: 'vd-btn', text: '↻ RELOAD', onClick: () => { frame.src = targetUrl; } }),
        el('button', { type: 'button', className: 'vd-btn vd-btn--ok', text: '↗ OPEN TAB', onClick: () => { window.open(targetUrl, '_blank', 'noopener,noreferrer'); } })
      ]);
      body.appendChild(toolbar);
      body.appendChild(frame);
      return;
    }

    if (app.kind === 'localai') {
      const out = el('pre', {
        className: 'vd-term-out',
        text: 'CYBERDECK OS // BUILT-IN LOCAL OLLAMA AI (127.0.0.1:11434 — ZERO INSTALL)\nConnecting to local Ollama engine...\n'
      });
      const inp = el('input', { className: 'vd-input', type: 'text', placeholder: 'Ask CyberDeckOS Built-In Local AI anything...', autocomplete: 'off' });
      fetch('http://127.0.0.1:11434/api/tags')
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          const names = ((d && d.models) || []).map((m) => m.name).filter(Boolean);
          out.textContent = `CYBERDECK OS // BUILT-IN LOCAL OLLAMA AI READY\nActive Models: ${names.join(', ') || 'qwen2.5:0.5b'}\nAsk ANY question below — general knowledge, cybersecurity, OSINT, Linux, or coding.\n`;
        })
        .catch(() => {
          out.textContent = 'CYBERDECK OS // BUILT-IN LOCAL OLLAMA AI\nNote: Running outside CyberDeckOS or Ollama starting on 127.0.0.1:11434.\nType a question below to connect.\n';
        });
      const sendAi = async () => {
        const q = inp.value.trim();
        if (!q) return;
        inp.value = '';
        out.textContent += `\n[YOU] ${q}\n[AI] Thinking locally...\n`;
        out.scrollTop = out.scrollHeight;
        try {
          const res = await askBuiltInOllama(q);
          out.textContent += `[OLLAMA · ${res.model}]\n${res.reply}\n`;
        } catch (err) {
          out.textContent += `[LOCAL AI] Could not reach 127.0.0.1:11434 (${err && err.message || 'offline'}). Inside CyberDeckOS, Ollama starts automatically on boot.\n`;
        }
        out.scrollTop = out.scrollHeight;
      };
      body.appendChild(out);
      body.appendChild(el('form', { className: 'vd-term-form', onSubmit: (e) => { e.preventDefault(); sendAi(); } }, [
        inp, el('button', { type: 'submit', className: 'vd-btn vd-btn--ok', text: 'ASK AI' })
      ]));
      return;
    }

    if (app.kind === 'terminal') {
      const WHD_ART = [
        '██╗    ██╗██╗  ██╗██╗████████╗███████╗██╗  ██╗ █████╗ ████████╗██████╗ ███████╗██╗   ██╗',
        '██║    ██║██║  ██║██║╚══██╔══╝██╔════╝██║  ██║██╔══██╗╚══██╔══╝██╔══██╗██╔════╝██║   ██║',
        '██║ █╗ ██║███████║██║   ██║   █████╗  ███████║███████║   ██║   ██║  ██║█████╗  ██║   ██║',
        '██║███╗██║██╔══██║██║   ██║   ██╔══╝  ██╔══██║██╔══██║   ██║   ██║  ██║██╔══╝  ╚██╗ ██╔╝',
        '╚███╔███╔╝██║  ██║██║   ██║   ███████╗██║  ██║██║  ██║   ██║   ██████╔╝███████╗ ╚████╔╝ ',
        ' ╚══╝╚══╝ ╚═╝  ╚═╝╚═╝   ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═════╝ ╚══════╝  ╚═══╝  '
      ].join('\n');
      const WHD_META = [
        '[ USER   ]  whitehat',
        '[ SYSTEM ]  CYBERDECKOS PROFESSIONAL (HARDENED KERNEL)',
        '[ SHELL  ]  PowerShell 7.4 // CyberDeckOS Virtual Shell',
        '[ STATUS ]  Online — Type "help" (tools, usage <nmap|web|wifi>, neofetch, ip, dns <domain>, ai <q>, clear)'
      ].join('\n');

      const artPre = el('pre', { className: 'vd-term-banner', text: WHD_ART });
      const bannerWrap = el('div', { className: 'vd-term-banner-wrap' }, [
        artPre,
        el('div', { className: 'vd-term-banner-handle', text: 'instagram.com/pinoyunknown' }),
        el('pre', { className: 'vd-term-banner-meta', text: WHD_META })
      ]);
      const out = el('pre', { className: 'vd-term-log', text: '' });
      const screen = el('div', { className: 'vd-shell-screen' }, [bannerWrap, out]);

      // Exact pixel-accurate centered responsive auto-fit for WHITEHATDEV ASCII art (ZERO clipping & ZERO scrollbar at any width/font!)
      const fitArtBanner = () => {
        if (!bannerWrap.isConnected) return;
        artPre.style.transform = 'none';
        artPre.style.marginBottom = '0px';
        const avail = bannerWrap.clientWidth - 4;
        const natural = artPre.scrollWidth;
        if (avail > 80 && natural > avail) {
          const scale = avail / natural;
          artPre.style.transformOrigin = 'top left';
          artPre.style.transform = `scale(${scale.toFixed(4)})`;
          artPre.style.marginBottom = `${-Math.ceil(artPre.offsetHeight * (1 - scale))}px`;
        } else {
          artPre.style.transformOrigin = 'top center';
        }
      };
      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => fitArtBanner());
        ro.observe(bannerWrap);
      }
      requestAnimationFrame(() => {
        fitArtBanner();
        setTimeout(fitArtBanner, 120);
      });

      const inp = el('input', { className: 'vd-input', type: 'text', placeholder: '┌──F*ckTh3Syst3m(whitehat@CYBERDECKOS)-[~] └─$ Enter command...', autocomplete: 'off' });
      const print = (txt) => { out.textContent += txt + '\n'; out.scrollTop = out.scrollHeight; };
      const runCmd = async (raw) => {
        const line = raw.trim();
        if (!line) return;
        print(`┌──F*ckTh3Syst3m(whitehat@CYBERDECKOS)-[~]\n└─$ ${line}`);
        const [cmd, ...rest] = line.split(/\s+/);
        const arg = rest.join(' ');
        const lc = cmd.toLowerCase();
        if (lc === 'help') {
          print('Available commands:\n  help            Show commands\n  tools / scanners List built-in Network, Web & Wi-Fi scanner commands\n  usage <tool>    Show exact usage (nmap, nikto, sqlmap, gobuster, wifi, web, harden)\n  ai <question>   Ask Built-In Local Ollama AI (127.0.0.1:11434)\n  neofetch        System & viewport telemetry\n  ip              Real live Public IP / ASN / GeoIP lookup\n  dns <domain>    Real live DNS-over-HTTPS A/MX records\n  calc <expr>     Math calculator (e.g. calc (45+15)*2)\n  radio           Open Lower-Third International Web Radio\n  world / cctv / notes / sysmon / aiapp\n  date / whoami / uname / clear');
        } else if (lc === 'tools' || lc === 'scanners') {
          print('=== CYBERDECK OS // NETWORK, WEB & WI-FI SCANNER COMMANDS ===\n[NETWORK]  nmap -sV -sC -T4 <target> | sudo arp-scan --localnet | sudo masscan <cidr> -p80,443\n[WEB]      nikto -h <url> | sqlmap -u "<url>" --batch | gobuster dir -u <url> -w /usr/share/wordlists/dirb/common.txt\n[WEB+]     ffuf -u <url>/FUZZ -w common.txt | whatweb -v <url> | sslscan <host>:443 | wapiti -u <url>\n[WI-FI]    iw dev | nmcli dev wifi list | sudo airodump-ng wlan0mon | wavemon\n[OSINT]    dnsrecon -d <domain> | whois <domain> | exiftool <file>\n[SECURITY] sudo cyberdeck-harden --audit | sudo cyber-anonymous start\nType "usage nmap", "usage web", "usage wifi", "usage sqlmap", or "usage harden" for full examples.');
        } else if (lc === 'usage') {
          const u = (arg || 'all').toLowerCase();
          const map = {
            nmap: 'NMAP USAGE:\n  nmap -sn 192.168.1.0/24           # Ping sweep LAN\n  nmap -sV -sC -T4 <target>         # Service + default scripts\n  nmap -p- --open -T4 <target>      # All 65,535 open ports\n  sudo nmap -sS -O -A <target>      # Stealth SYN + OS detect',
            web: 'WEB SCANNERS USAGE:\n  nikto -h https://target.local     # Web server headers & CVEs\n  whatweb -v https://target.local   # Stack/CMS fingerprint\n  wafw00f https://target.local      # WAF detection\n  gobuster dir -u https://target.local -w /usr/share/wordlists/dirb/common.txt\n  sslscan target.local:443          # TLS/cipher audit',
            nikto: 'NIKTO USAGE:\n  nikto -h https://target.local\n  nikto -h http://127.0.0.1:8765 -o nikto-report.txt',
            sqlmap: 'SQLMAP USAGE:\n  sqlmap -u "https://target.local/item?id=1" --batch --banner\n  sqlmap -u "https://target.local/item?id=1" --dbs --batch',
            gobuster: 'GOBUSTER & FFUF USAGE:\n  gobuster dir -u https://target.local -w /usr/share/wordlists/dirb/common.txt\n  ffuf -u https://target.local/FUZZ -w /usr/share/wordlists/dirb/common.txt -mc 200,301,302',
            wifi: 'WI-FI SCANNERS USAGE:\n  iw dev                            # Show Wi-Fi interfaces\n  nmcli dev wifi list               # List nearby SSIDs & channels\n  sudo airmon-ng start wlan0        # Enable monitor mode\n  sudo airodump-ng wlan0mon         # Live AP & client scanner\n  wavemon                           # Live RF signal/SNR monitor',
            harden: 'CYBERDECK KERNEL & OS SECURITY:\n  sudo cyberdeck-harden --audit     # 12-point KSPP + UFW + AppArmor score\n  sudo cyberdeck-harden --verify    # SHA-256 anti-tamper seal check\n  sudo cyber-anonymous start        # Full Tor IPv4/IPv6 + fingerprint shield'
          };
          print(map[u] || 'Usage: usage <nmap|web|nikto|sqlmap|gobuster|wifi|harden>  (or type "tools")');
        } else if (lc === 'ai') {
          if (!arg) { print('Usage: ai <your question>'); }
          else {
            print('Querying Built-In Local Ollama AI...');
            try {
              const r = await askBuiltInOllama(arg);
              print(`[${r.model}]\n${r.reply}`);
            } catch (_e) { print('[ERR] Local Ollama 127.0.0.1:11434 not reachable from this host.'); }
          }
        } else if (lc === 'cctv') {
          openApp(APPS.find((x) => x.id === 'cctv'));
          print('[OK] Launched Global Public CCTV.');
        } else if (lc === 'aiapp') {
          openApp(APPS.find((x) => x.id === 'localai'));
          print('[OK] Launched Built-In Local AI.');
        } else if (lc === 'clear' || lc === 'cls') {
          out.textContent = '';
        } else if (lc === 'date') {
          print(new Date().toString());
        } else if (lc === 'whoami') {
          print('whitehat (Team White Hat // Cabin Castle)');
        } else if (lc === 'uname') {
          print(`CyberDeckOS PROFESSIONAL v2.2 (${navigator.platform || 'Cross-Platform'})`);
        } else if (lc === 'neofetch') {
          print(`  OS      : CyberDeckOS PROFESSIONAL v2.2 (Virtual Monitor-01)\n  CORES   : ${navigator.hardwareConcurrency || 4} Logical Threads\n  DISPLAY : ${window.innerWidth}x${window.innerHeight}\n  ONLINE  : ${navigator.onLine ? 'CONNECTED' : 'OFFLINE'}\n  WORLD   : ${resolvedWorldUrl}`);
        } else if (lc === 'calc') {
          print(`= ${safeCalc(arg)}`);
        } else if (lc === 'radio') {
          toggleRadioHud(true);
          print('[OK] Opened Lower-Third International Web Radio Stream HUD.');
        } else if (lc === 'world') {
          openApp(APPS[0]);
          print('[OK] Launched CyberWorld 3D.');
        } else if (lc === 'ip') {
          print('Querying live public IP & GeoIP...');
          try {
            const d = await fetch('https://ipwho.is/').then((r) => r.json());
            print(`  IP  : ${d.ip}\n  ISP : ${d.connection?.isp || 'N/A'} (AS${d.connection?.asn || '?'})\n  GEO : ${d.city}, ${d.region}, ${d.country} (${d.latitude}, ${d.longitude})`);
          } catch (_e) { print('[ERR] Network lookup unavailable offline.'); }
        } else if (lc === 'dns') {
          const dom = (arg || 'futuristicsoftwares.github.io').replace(/^https?:\/\//i, '').split('/')[0];
          print(`Resolving DNS for ${dom}...`);
          try {
            const d = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(dom)}&type=A`).then((r) => r.json());
            const ans = (d.Answer || []).map((a) => `  A  ${a.name} -> ${a.data} (TTL ${a.TTL}s)`).join('\n');
            print(ans || '  No A records returned.');
          } catch (_e) { print('[ERR] DNS lookup failed.'); }
        } else {
          print(`Unknown command "${cmd}". Type "help".`);
        }
      };
      const form = el('form', { className: 'vd-term-form', onSubmit: (e) => { e.preventDefault(); const v = inp.value; inp.value = ''; runCmd(v); } }, [
        inp, el('button', { type: 'submit', className: 'vd-btn vd-btn--ok', text: 'RUN' })
      ]);
      body.appendChild(screen);
      body.appendChild(form);
      return;
    }

    if (app.kind === 'netscan') {
      const inp = el('input', { className: 'vd-input', type: 'text', placeholder: 'Enter domain or public IP (e.g. google.com, 1.1.1.1)...', value: 'futuristicsoftwares.github.io' });
      const out = el('pre', { className: 'vd-term-out', text: 'Ready. Enter any domain or public IPv4 to resolve live DNS (A/MX/NS) + GeoIP/ASN.' });
      const scan = async () => {
        const q = inp.value.trim().replace(/^https?:\/\//i, '').split('/')[0];
        if (!q) return;
        out.textContent = `Scanning ${q} via Google DoH & ipwho.is...`;
        try {
          let ip = q;
          const lines = [`TARGET : ${q}`];
          if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(q)) {
            const [a, mx, ns] = await Promise.all([
              fetch(`https://dns.google/resolve?name=${encodeURIComponent(q)}&type=A`).then((r) => r.json()).catch(() => ({})),
              fetch(`https://dns.google/resolve?name=${encodeURIComponent(q)}&type=MX`).then((r) => r.json()).catch(() => ({})),
              fetch(`https://dns.google/resolve?name=${encodeURIComponent(q)}&type=NS`).then((r) => r.json()).catch(() => ({}))
            ]);
            const aList = (a.Answer || []).filter((x) => x.type === 1).map((x) => x.data);
            if (aList[0]) ip = aList[0];
            lines.push(`A IPs  : ${aList.join(', ') || 'None'}`);
            lines.push(`MX     : ${(mx.Answer || []).slice(0, 3).map((x) => x.data).join(' | ') || 'None'}`);
            lines.push(`NS     : ${(ns.Answer || []).slice(0, 3).map((x) => x.data).join(' | ') || 'None'}`);
          }
          if (/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) {
            const geo = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`).then((r) => r.json()).catch(() => null);
            if (geo && geo.success !== false) {
              lines.push(`LIVE IP: ${geo.ip}`);
              lines.push(`ASN/ISP: AS${geo.connection?.asn || '?'} • ${geo.connection?.isp || geo.connection?.org || 'N/A'}`);
              lines.push(`GEO    : ${geo.city}, ${geo.region}, ${geo.country} (${geo.latitude}, ${geo.longitude})`);
            }
          }
          out.textContent = lines.join('\n');
        } catch (_e) { out.textContent = 'Lookup failed — verify internet connection.'; }
      };
      body.appendChild(el('form', { className: 'vd-term-form', onSubmit: (e) => { e.preventDefault(); scan(); } }, [
        inp, el('button', { type: 'submit', className: 'vd-btn vd-btn--ok', text: 'SCAN LIVE' })
      ]));
      body.appendChild(out);
      return;
    }

    if (app.kind === 'cctv') {
      const GLOBAL_VD_CAMS = [
        { name: 'Norway · Live MJPEG Street', reg: 'EUROPE · NO', url: 'http://77.222.181.11:8080/mjpg/video.mjpg', live: true },
        { name: 'USA · Live MJPEG Public Cam', reg: 'AMERICAS · US', url: 'http://204.106.237.68:88/mjpg/1/video.mjpg', live: true },
        { name: 'Philippines · DOST-PAGASA Animated Radar', reg: 'ASIA · PH', url: 'https://src.meteopilipinas.gov.ph/repo/mtsat-colored/24hour/latest-him-colored.gif', live: true },
        { name: 'Australia · Sydney Harbour Bridge IP', reg: 'ASIA · AU', url: 'https://webcams.transport.nsw.gov.au/livetraffic-webcams/cameras/sydney_harbour_bridge.jpeg', live: false },
        { name: 'Hong Kong · Kowloon Nathan Rd IP', reg: 'ASIA · HK', url: 'https://tdcctv.data.one.gov.hk/K107F.JPG', live: false },
        { name: 'Hong Kong · Tsing Ma Bridge IP', reg: 'ASIA · HK', url: 'https://tdcctv.data.one.gov.hk/TC551F.JPG', live: false },
        { name: 'USA Seattle · I-5 Express Lanes IP', reg: 'AMERICAS · US', url: 'https://images.wsdot.wa.gov/nw/005vc16645.jpg', live: false },
        { name: 'Space · JMA Himawari-9 Asia & PH', reg: 'SPACE · GEO', url: 'https://www.data.jma.go.jp/mscweb/data/himawari/img/fd_/fd__trm_0000.jpg', live: false }
      ];
      const status = el('div', { text: 'Streaming live global public CCTV (NO / US / PH / AU / HK / SG / Space)...' });
      const grid = el('div', { className: 'vd-cctv-grid' });
      const loadCams = async () => {
        status.textContent = 'Syncing global continuous MJPEG + Asia/World public cameras...';
        const ts = Date.now();
        grid.textContent = '';
        GLOBAL_VD_CAMS.forEach((c) => {
          const src = c.live ? c.url : `${c.url}?t=${ts}`;
          grid.appendChild(el('div', { className: 'vd-cctv-card' }, [
            el('img', { src, alt: c.name, referrerpolicy: 'no-referrer', loading: 'eager' }),
            el('span', { text: `${c.live ? '● LIVE' : '● IP'} · ${c.name}` })
          ]));
        });
        try {
          const d = await fetch('https://api.data.gov.sg/v1/transport/traffic-images').then((r) => r.json());
          const cams = (d?.items?.[0]?.cameras || []).slice(0, 4);
          cams.forEach((c) => {
            if (!c.image || !c.image.startsWith('https://images.data.gov.sg/')) return;
            grid.appendChild(el('div', { className: 'vd-cctv-card' }, [
              el('img', { src: c.image, alt: `Singapore Cam ${c.camera_id}`, referrerpolicy: 'no-referrer', loading: 'lazy' }),
              el('span', { text: `● ASIA · SG LTA #${c.camera_id}` })
            ]));
          });
          status.textContent = `LIVE GLOBAL CCTV ACTIVE (${GLOBAL_VD_CAMS.length + cams.length} simultaneous streams: NO / US / PH / AU / HK / SG / Space)`;
        } catch (_e) {
          status.textContent = `LIVE GLOBAL CCTV ACTIVE (${GLOBAL_VD_CAMS.length} continuous MJPEG & public streams)`;
        }
      };
      body.appendChild(el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:6px' }, [
        status, el('button', { type: 'button', className: 'vd-btn vd-btn--ok', text: '↻ REFRESH', onClick: loadCams })
      ]));
      body.appendChild(grid);
      loadCams();
      return;
    }

    if (app.kind === 'notes') {
      const KEY = 'fs_vd_cyberpad_v2';
      const ta = el('textarea', { className: 'vd-term-out', placeholder: 'CyberPad tactical notes (auto-saved on-device)...' });
      try { ta.value = localStorage.getItem(KEY) || ''; } catch (_e) { /* ignore */ }
      ta.addEventListener('input', () => { try { localStorage.setItem(KEY, ta.value); } catch (_e) { /* ignore */ } });
      body.appendChild(el('div', { style: 'display:flex;gap:6px' }, [
        el('button', { type: 'button', className: 'vd-btn vd-btn--ok', text: '⬇ EXPORT .TXT', onClick: () => {
          const b = new Blob([ta.value], { type: 'text/plain;charset=utf-8' });
          const u = URL.createObjectURL(b);
          const a = el('a', { href: u, download: 'cyberpad-notes.txt' });
          a.click(); setTimeout(() => URL.revokeObjectURL(u), 800);
        } }),
        el('button', { type: 'button', className: 'vd-btn vd-btn--danger', text: 'CLEAR', onClick: () => { ta.value = ''; try { localStorage.removeItem(KEY); } catch (_e) {} } })
      ]));
      body.appendChild(ta);
      return;
    }

    if (app.kind === 'calc') {
      const disp = el('input', { className: 'vd-input', type: 'text', value: '', placeholder: '0' });
      const keys = ['7','8','9','/','4','5','6','*','1','2','3','-','0','.','^','+','(',')','C','='];
      const grid = el('div', { className: 'vd-calc-grid' }, keys.map((k) => el('button', {
        type: 'button', className: `vd-btn vd-calc-btn${k === '=' ? ' vd-btn--ok' : (k === 'C' ? ' vd-btn--danger' : '')}`, text: k,
        onClick: () => {
          if (k === 'C') disp.value = '';
          else if (k === '=') disp.value = safeCalc(disp.value);
          else disp.value += k;
        }
      })));
      body.appendChild(disp);
      body.appendChild(grid);
      return;
    }

    if (app.kind === 'keyboard') {
      const preview = el('input', { className: 'vd-input', type: 'text', placeholder: 'Tap keys below (types into active input or here)...' });
      const rows = [
        ['1','2','3','4','5','6','7','8','9','0','BKSP'],
        ['Q','W','E','R','T','Y','U','I','O','P'],
        ['A','S','D','F','G','H','J','K','L','ENTER'],
        ['Z','X','C','V','B','N','M','.','-','SPACE']
      ];
      const grid = el('div', { className: 'vd-kbd-grid' }, rows.map((r) => el('div', { className: 'vd-kbd-row' }, r.map((k) => el('button', {
        type: 'button', className: 'vd-kbd-key', text: k,
        onClick: () => {
          const tgt = lastFocusedInput && document.body.contains(lastFocusedInput) ? lastFocusedInput : preview;
          if (k === 'BKSP') tgt.value = tgt.value.slice(0, -1);
          else if (k === 'SPACE') tgt.value += ' ';
          else if (k === 'ENTER') tgt.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
          else tgt.value += k.toLowerCase();
          tgt.dispatchEvent(new Event('input', { bubbles: true }));
        }
      })))));
      body.appendChild(preview);
      body.appendChild(grid);
      return;
    }

    if (app.kind === 'sysmon') {
      const pre = el('pre', { className: 'vd-term-out' });
      const updateMon = () => {
        const memGb = navigator.deviceMemory ? `${navigator.deviceMemory} GB (Browser Reported)` : 'Dynamic OS Managed';
        const conn = navigator.connection ? `${navigator.connection.effectiveType || '4g'} • ${navigator.connection.downlink || '?'} Mbps` : 'Active';
        pre.textContent = [
          'CYBERDECK OS // LIVE HARDWARE & RUNTIME TELEMETRY',
          '--------------------------------------------------',
          `PLATFORM     : ${navigator.platform || 'CyberDeckOS'}`,
          `CPU THREADS  : ${navigator.hardwareConcurrency || 4} Logical Cores`,
          `MEMORY       : ${memGb}`,
          `VIEWPORT     : ${window.innerWidth} x ${window.innerHeight} (DPR ${window.devicePixelRatio || 1})`,
          `ONLINE STATE : ${navigator.onLine ? 'ONLINE' : 'OFFLINE'} (${conn})`,
          `WEB RADIO    : ${radioState.playing ? `ON AIR — ${radioState.current?.name}` : 'STANDBY'}`,
          `WORLD 3D URL : ${resolvedWorldUrl}`,
          `LOCAL CLOCK  : ${new Date().toLocaleTimeString()}`
        ].join('\n');
      };
      updateMon();
      const iv = setInterval(() => { if (!document.body.contains(pre)) clearInterval(iv); else updateMon(); }, 1000);
      body.appendChild(pre);
      return;
    }

    if (app.kind === 'updater') {
      const info = el('pre', { className: 'vd-term-out', text: 'Querying live FuturisticSoftwares GitHub repositories...' });
      body.appendChild(info);
      fetch('https://api.github.com/orgs/FuturisticSoftwares/repos?sort=updated&per_page=10')
        .then((r) => r.json())
        .then((list) => {
          if (!Array.isArray(list)) { info.textContent = 'GitHub API rate-limited; retry shortly.'; return; }
          info.textContent = list.map((r) => `[SYNCED] ${r.full_name} (${r.default_branch}) — updated ${String(r.updated_at || '').slice(0, 19).replace('T', ' ')} UTC`).join('\n');
        })
        .catch(() => { info.textContent = 'Offline mode: connect to internet to query live GitHub updates.'; });
    }
  }

  function openApp(app) {
    if (startMenu) startMenu.classList.add('is-hidden');
    if (app.kind === 'radio') {
      toggleRadioHud(true);
      if (!radioState.expanded) {
        radioState.expanded = true;
        radioHud?.classList.add('is-expanded');
        syncRadioHeader();
      }
      return;
    }
    const existing = document.getElementById(`vd-win-${app.id}`);
    if (existing) {
      existing.classList.remove('is-min');
      existing.style.zIndex = String(++zTop);
      return;
    }

    const win = el('section', { id: `vd-win-${app.id}`, className: `vd-win${app.kind === 'terminal' ? ' vd-win--terminal' : ''}${isMobile() ? ' is-max' : ''}` });
    if (!isMobile()) {
      const deskW = (document.getElementById('vd-desktop')?.clientWidth || window.innerWidth || 1280);
      const maxLeft = Math.max(12, deskW - (app.kind === 'terminal' ? 752 : 712));
      const prefLeft = 205 + (winCount % 4) * 28;
      win.style.left = `${Math.min(prefLeft, maxLeft)}px`;
      win.style.top = `${16 + (winCount % 4) * 24}px`;
    }
    win.style.zIndex = String(++zTop);
    winCount += 1;

    const minBtn = el('button', { type: 'button', className: 'vd-btn', text: '_', title: 'Minimize', onClick: () => win.classList.add('is-min') });
    const maxBtn = el('button', { type: 'button', className: 'vd-btn', text: '□', title: 'Maximize / Restore', onClick: () => win.classList.toggle('is-max') });
    const closeBtn = el('button', { type: 'button', className: 'vd-btn vd-btn--danger', text: '×', title: 'Close', onClick: () => {
      win.remove();
      document.getElementById(`vd-tb-${app.id}`)?.remove();
    } });
    const bar = el('div', { className: 'vd-win__bar' }, [
      el('span', { text: `${app.icon} ${app.label.toUpperCase()} // VIRTUAL APP` }),
      el('div', { className: 'vd-win__ctrls' }, [minBtn, maxBtn, closeBtn])
    ]);
    const body = el('div', { className: 'vd-win__body' });
    buildAppContent(app, body);
    win.appendChild(bar);
    win.appendChild(body);
    winHost.appendChild(win);

    // Pointer Drag + Magnetic Edge Snap
    let drag = false; let dx = 0; let dy = 0;
    bar.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || win.classList.contains('is-max')) return;
      drag = true;
      win.style.zIndex = String(++zTop);
      const r = win.getBoundingClientRect();
      dx = e.clientX - r.left; dy = e.clientY - r.top;
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener('pointermove', (e) => {
      if (!drag) return;
      let nx = e.clientX - dx; let ny = e.clientY - dy;
      if (nx < 16) nx = 0;
      if (ny < 16) ny = 0;
      win.style.left = `${Math.max(0, nx)}px`;
      win.style.top = `${Math.max(0, ny)}px`;
    });
    bar.addEventListener('pointerup', () => { drag = false; });
    win.addEventListener('pointerdown', () => { win.style.zIndex = String(++zTop); });

    const tbBtn = el('button', {
      id: `vd-tb-${app.id}`, type: 'button', className: 'vd-btn', text: `${app.icon} ${app.label}`,
      onClick: () => { win.classList.remove('is-min'); win.style.zIndex = String(++zTop); }
    });
    taskList.appendChild(tbBtn);
  }

  /* Mount Desktop Icons & Start Menu Items */
  APPS.forEach((app) => {
    iconsHost.appendChild(el('button', { type: 'button', className: 'vd-icon', onClick: () => openApp(app) }, [
      el('span', { className: 'vd-icon__glyph', text: app.icon }),
      el('span', { text: app.label })
    ]));
    startMenu?.appendChild(el('button', { type: 'button', className: 'vd-start-item', onClick: () => openApp(app) }, [
      el('span', { text: app.icon }),
      el('span', { text: app.label })
    ]));
  });

  startBtn?.addEventListener('click', () => startMenu?.classList.toggle('is-hidden'));
  document.getElementById('vd-open-world')?.addEventListener('click', () => openApp(APPS[0]));
  document.getElementById('vd-conky-toggle')?.addEventListener('click', () => {
    if (!conkyEl) return;
    if (isMobile()) conkyEl.classList.toggle('is-mobile-shown');
    else conkyEl.classList.toggle('is-hidden');
  });
  document.getElementById('vd-full-btn')?.addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });
  document.getElementById('vd-tile-btn')?.addEventListener('click', () => {
    const wins = Array.from(winHost.querySelectorAll('.vd-win:not(.is-min)'));
    const desk = document.getElementById('vd-desktop');
    const leftPad = 196;
    const rightPad = (conkyEl && !conkyEl.classList.contains('is-hidden') && !isMobile()) ? 256 : 16;
    const availW = Math.max(420, (desk ? desk.clientWidth : window.innerWidth) - leftPad - rightPad);
    const availH = Math.max(320, (desk ? desk.clientHeight : (window.innerHeight - 90)) - 24);
    const colW = Math.max(260, Math.floor((availW - 10) / 2));
    const rowH = Math.max(220, Math.floor((availH - 10) / Math.max(1, Math.ceil(wins.length / 2))));
    wins.forEach((w, idx) => {
      w.classList.remove('is-max');
      w.style.left = `${leftPad + (idx % 2) * (colW + 10)}px`;
      w.style.top = `${10 + Math.floor(idx / 2) * (rowH + 10)}px`;
      w.style.width = `${colW}px`;
      w.style.height = `${rowH}px`;
    });
  });

  if (resSelect && viewport) {
    resSelect.addEventListener('change', () => {
      if (resSelect.value === 'auto') {
        viewport.style.width = '100%';
        viewport.style.height = '100%';
      } else {
        const [w, h] = resSelect.value.split('x');
        viewport.style.width = `min(100vw, ${w}px)`;
        viewport.style.height = `min(100vh, ${h}px)`;
      }
      if (resReadout) resReadout.textContent = resSelect.value.toUpperCase();
    });
  }

  if (bgInput) {
    bgInput.addEventListener('change', () => {
      const f = bgInput.files && bgInput.files[0];
      if (!f) return;
      const objUrl = URL.createObjectURL(f);
      if (f.type.startsWith('video/')) {
        bgImg.classList.add('is-hidden');
        bgVideo.src = objUrl;
        bgVideo.classList.remove('is-hidden');
      } else {
        bgVideo.classList.add('is-hidden');
        bgImg.src = objUrl;
        bgImg.classList.remove('is-hidden');
      }
    });
  }

  /* Live Clock, Uptime & Smooth FPS Telemetry */
  const startMs = Date.now();
  let frames = 0; let lastFpsTs = performance.now();
  function countFps(now) {
    frames += 1;
    if (now - lastFpsTs >= 1000) {
      const fpsEl = document.getElementById('vd-fps');
      if (fpsEl) fpsEl.textContent = `${frames} FPS`;
      frames = 0; lastFpsTs = now;
    }
    requestAnimationFrame(countFps);
  }
  requestAnimationFrame(countFps);

  function tick() {
    const now = new Date();
    const loc = now.toTimeString().slice(0, 8);
    const utc = now.toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
    document.getElementById('vd-clock').textContent = loc;
    document.getElementById('vd-tray-time').textContent = loc;
    document.getElementById('vd-date').textContent = utc;
    const sec = Math.floor((Date.now() - startMs) / 1000);
    document.getElementById('vd-uptime').textContent = `${Math.floor(sec / 60)}m ${String(sec % 60).padStart(2, '0')}s`;
    document.getElementById('vd-cores').textContent = `${navigator.hardwareConcurrency || 4} CORES`;
    document.getElementById('vd-net').textContent = navigator.onLine ? 'ONLINE' : 'OFFLINE';
  }
  tick();
  setInterval(tick, 1000);
})();
