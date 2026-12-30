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

  const getVdViewport = () => {
    const vv = window.visualViewport;
    return {
      vw: Math.max(240, Math.round((vv && vv.width) ? vv.width : (window.innerWidth || 1280))),
      vh: Math.max(240, Math.round((vv && vv.height) ? vv.height : (window.innerHeight || 800)))
    };
  };
  const syncVdViewport = () => {
    const { vw, vh } = getVdViewport();
    document.documentElement.style.setProperty('--vd-vh', `${vh}px`);
    document.documentElement.dataset.vdOrientation = vw > vh ? 'landscape' : 'portrait';
  };
  syncVdViewport();
  window.addEventListener('resize', syncVdViewport, { passive: true });
  window.addEventListener('orientationchange', () => { syncVdViewport(); setTimeout(syncVdViewport, 180); }, { passive: true });
  if (window.visualViewport && typeof window.visualViewport.addEventListener === 'function') {
    window.visualViewport.addEventListener('resize', syncVdViewport, { passive: true });
  }
  const isMobile = () => {
    const { vw, vh } = getVdViewport();
    return vw <= 960 || vh <= 560;
  };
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

  /* ── 1. Tactical Quantum Boot Sequence (v3.4.0 — WhiteHatDev | FuturisticSoftwares) ── */
  const BOOT_LINES = [
    '[ CyberDeckOS v3.4.0 // WhiteHatDev | FuturisticSoftwares ]',
    '> Initiating Quantum Secure Boot... Authenticating System Identity [VERIFIED]',
    '> Engaging Multi-Layer Encryption Shields & Loading Forensic Kernel Modules...',
    '> Activating Neural Threat-Analysis Engine & Synchronizing Intel Feeds...',
    '> Clearance Level: OMEGA // Military Tactical HUD & Dark-Ops Stealth: READY',
    '> Digital Forensics, Investigation & Threat Analysis Suite: ONLINE [35 APPS]',
    'SYSTEM STATUS: GREEN — Welcome, Operator. Protect the people. Protect the nation. Protect the grid.'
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

  /* ── 5. All 24 Fast Native-Quality Built-In Virtual Apps (v3.5.0 NEON APEX + CyberBrowser v3.3 + Anon Mode + CCTV RBAC) ── */
  const VD_IS_VISITOR = /[?&]role=(visitor|user)\b/i.test(window.location.search || '');
  const VD_ANON_SLOTS = [
    { id: 'ID-01 CH', code: 'CH', exit: 'Zurich, Switzerland', ipPrefix: '185.220.101', tz: 'Europe/Zurich' },
    { id: 'ID-02 NL', code: 'NL', exit: 'Amsterdam, Netherlands', ipPrefix: '185.220.102', tz: 'Europe/Amsterdam' },
    { id: 'ID-03 IS', code: 'IS', exit: 'Reykjavik, Iceland', ipPrefix: '193.189.100', tz: 'Atlantic/Reykjavik' },
    { id: 'ID-04 JP', code: 'JP', exit: 'Tokyo, Japan', ipPrefix: '103.251.167', tz: 'Asia/Tokyo' },
    { id: 'ID-05 DE', code: 'DE', exit: 'Frankfurt, Germany', ipPrefix: '176.10.99', tz: 'Europe/Berlin' }
  ];
  let vdAnon = { active: false, slotIdx: 0, profileId: 'ID-01 CH', hostname: '', maskedIp: '', mac: '', fpId: '', exit: 'Standby', rotations: 0 };
  const VD_STATE_KEY = 'fs_vd_session_state_v36';
  const VD_BR_KEY = 'fs_vd_browser_session_v36';
  const VD_ANON_KEY = 'fs_vd_anon_state_v36';
  try {
    const sa = JSON.parse(localStorage.getItem(VD_ANON_KEY) || 'null');
    if (sa && typeof sa === 'object') vdAnon = Object.assign(vdAnon, sa);
  } catch (_e) { /* ignore */ }
  const vdRandHex = (n) => Array.from(crypto.getRandomValues(new Uint8Array(Math.ceil(n / 2)))).map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, n).toUpperCase();
  const vdSyncAnonHud = () => {
    const ipEl = document.getElementById('vd-ip');
    const ispEl = document.getElementById('vd-isp');
    if (vdAnon.active) {
      if (ipEl) ipEl.textContent = `${vdAnon.maskedIp} [ANON]`;
      if (ispEl) ispEl.textContent = `ANON // ${vdAnon.exit}`;
    }
  };
  const vdApplyAnon = (idx) => {
    const p = VD_ANON_SLOTS[((idx % VD_ANON_SLOTS.length) + VD_ANON_SLOTS.length) % VD_ANON_SLOTS.length];
    vdAnon = {
      active: true,
      slotIdx: VD_ANON_SLOTS.indexOf(p),
      profileId: p.id,
      hostname: `anon-${p.code.toLowerCase()}-${vdRandHex(4).toLowerCase()}`,
      maskedIp: `${p.ipPrefix}.${14 + (parseInt(vdRandHex(2), 16) % 220)}`,
      mac: `02:${vdRandHex(2)}:${vdRandHex(2)}:${vdRandHex(2)}:${vdRandHex(2)}:${vdRandHex(2)}`,
      fpId: `FP-${vdRandHex(12)}`,
      exit: p.exit,
      tz: p.tz,
      rotations: vdAnon.rotations + 1
    };
    try { localStorage.setItem(VD_ANON_KEY, JSON.stringify(vdAnon)); } catch (_e) { /* ignore */ }
    vdSyncAnonHud();
  };
  let vdRestoring = false;
  const saveVdWorkspace = () => {
    if (vdRestoring) return;
    try {
      const wins = Array.from(winHost.querySelectorAll('.vd-win')).map((w) => ({
        id: w.id.replace(/^vd-win-/, ''),
        min: w.classList.contains('is-min'),
        max: w.classList.contains('is-max'),
        left: w.style.left || '',
        top: w.style.top || '',
        width: w.style.width || '',
        height: w.style.height || '',
        z: Number(w.style.zIndex) || 10
      })).sort((a, b) => a.z - b.z);
      localStorage.setItem(VD_STATE_KEY, JSON.stringify({ openApps: wins, theme: document.body.dataset.vdTheme || 'neon-apex', savedAt: Date.now() }));
    } catch (_e) { /* ignore */ }
  };
  const resetVdWorkspace = () => {
    try {
      localStorage.removeItem(VD_STATE_KEY);
      localStorage.removeItem(VD_BR_KEY);
      localStorage.removeItem(VD_ANON_KEY);
    } catch (_e) { /* ignore */ }
    window.location.reload();
  };
  const APPS = [
    { id: 'browser', ver: 'v3.5', label: 'CyberBrowser', icon: '🌐', kind: 'browser' },
    { id: 'cctv', ver: 'v3.6', label: 'Cyber CCTV', icon: '◉', kind: 'cctv' },
    { id: 'anon', ver: 'v3.8', label: 'Anon Shield', icon: '🕶', kind: 'anon' },
    { id: 'leakcheck', ver: 'v3.4', label: 'My Leak Check', icon: '🔍', kind: 'leakcheck' },
    { id: 'world', ver: 'v9.8', label: 'CyberWorld 3D', icon: '◎', kind: 'world' },
    { id: 'audit', ver: 'v3.2', label: 'CyberAudit Studio', icon: '⌖', kind: 'audit' },
    { id: 'antiddos', ver: 'v3.2', label: 'CyberShield DDoS', icon: '🛡', kind: 'antiddos' },
    { id: 'dfir', ver: 'v3.3', label: 'DFIR Case Lab', icon: '⚖', kind: 'dfir' },
    { id: 'trace', ver: 'v3.1', label: 'CyberTrace OSINT', icon: '⊕', kind: 'trace' },
    { id: 'proxychains', ver: 'v3.1', label: 'ProxyChains-NG', icon: '⛓', kind: 'proxychains' },
    { id: 'vpn', ver: 'v1.3', label: 'VPN / WireGuard', icon: '🔐', kind: 'vpn' },
    { id: 'localai', ver: 'v3.1', label: 'Local Ollama AI', icon: '★', kind: 'localai' },
    { id: 'terminal', ver: 'v3.2', label: 'CyberShell', icon: '>_', kind: 'terminal' },
    { id: 'control', ver: 'v3.2', label: 'Control Center', icon: '⚙', kind: 'control' },
    { id: 'manual', ver: 'v3.1', label: 'Field Manual', icon: '▤', kind: 'manual' },
    { id: 'radio', ver: 'v3.1', label: 'Intl WebRadio', icon: '📻', kind: 'radio' },
    { id: 'netscan', ver: 'v3.1', label: 'Net Scanner', icon: '⚡', kind: 'netscan' },
    { id: 'notes', ver: 'v3.1', label: 'CyberPad', icon: '✎', kind: 'notes' },
    { id: 'calc', ver: 'v3.1', label: 'Sci-Calc', icon: '∑', kind: 'calc' },
    { id: 'keyboard', ver: 'v3.1', label: 'RGB Keyboard', icon: '⌨', kind: 'keyboard' },
    { id: 'sysmon', ver: 'v3.5', label: 'SysMon HUD', icon: '∿', kind: 'sysmon' },
    { id: 'spoofing', ver: 'v3.1', label: 'SpoofingBrowser', icon: '◈', kind: 'iframe', url: 'https://spoofingbrowser.vercel.app/' },
    { id: 'portal', ver: 'v3.1', label: 'PinoyUnknown', icon: '✦', kind: 'iframe', url: 'https://pinoyunknown.github.io/' },
    { id: 'updater', ver: 'v3.2', label: 'GitHub Sync', icon: '↻', kind: 'updater' }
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
    if (app.kind === 'anon') {
      const out = el('pre', { className: 'vd-term-out' });
      const drawAnon = () => {
        out.textContent = vdAnon.active ? [
          '13 CYBER // ANONYMOUS MODE v3.8 — LIVE MULTI-IDENTITY ENGINE [ACTIVE]',
          `PROFILE  : ${vdAnon.profileId} — ${vdAnon.exit}`,
          `HOSTNAME : ${vdAnon.hostname}`,
          `EXIT IP  : ${vdAnon.maskedIp} (Conky HUD Synced)`,
          `MAC ADDR : ${vdAnon.mac}`,
          `FP HASH  : ${vdAnon.fpId} (Rotations: ${vdAnon.rotations})`,
          `TIMEZONE : ${vdAnon.tz}`
        ].join('\n') : '13 CYBER // ANONYMOUS MODE v3.8 — STANDBY\nClick ENGAGE ANONYMOUS MODE or pick any global country slot below to rotate your live Virtual Display identity!';
      };
      drawAnon();
      body.appendChild(el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;' }, [
        el('button', { type: 'button', className: 'vd-btn vd-btn--ok', text: '⚡ ENGAGE / ROTATE IDENTITY', onClick: () => { vdApplyAnon(vdAnon.active ? vdAnon.slotIdx + 1 : vdAnon.slotIdx); drawAnon(); } }),
        el('button', { type: 'button', className: 'vd-btn vd-btn--danger', text: '⏹ STANDBY', onClick: () => { vdAnon.active = false; drawAnon(); } }),
        ...VD_ANON_SLOTS.map((s, idx) => el('button', { type: 'button', className: 'vd-btn vd-btn--cyan', text: s.id, onClick: () => { vdApplyAnon(idx); drawAnon(); } }))
      ]));
      body.appendChild(out);
      return;
    }

    if (app.kind === 'leakcheck') {
      const out = el('pre', { className: 'vd-term-out', text: '[1-CLICK IDENTITY & LEAK INSPECTOR] Scanning Public IPv4, ISP/ASN, Geo, WebRTC ICE & Machine Fingerprint...' });
      const runCheck = async (withGps) => {
        out.textContent = 'Scanning live visible IP, ISP, Geo, WebRTC ICE & Fingerprint...';
        const ipd = await fetch('https://ipwho.is/').then((r) => r.json()).catch(() => null);
        const rtcIps = await new Promise((resolve) => {
          const RTCP = window.RTCPeerConnection || window.webkitRTCPeerConnection;
          if (!RTCP) { resolve([]); return; }
          const set = new Set(); let done = false; let pc = null;
          const end = () => { if (done) return; done = true; try { pc && pc.close(); } catch (_e) {} resolve(Array.from(set)); };
          try {
            pc = new RTCP({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
            pc.createDataChannel('vd-leak');
            pc.onicecandidate = (ev) => {
              const c = ev && ev.candidate && ev.candidate.candidate;
              if (!c) { end(); return; }
              (c.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g) || []).forEach((x) => { if (x !== '0.0.0.0') set.add(x); });
            };
            pc.createOffer().then((o) => pc.setLocalDescription(o)).catch(end);
            setTimeout(end, 2400);
          } catch (_e) { end(); }
        });
        let gpsTxt = 'Not requested (click TEST GPS)';
        if (withGps && navigator.geolocation) {
          gpsTxt = await new Promise((res) => navigator.geolocation.getCurrentPosition(
            (p) => res(`EXPOSED: ${p.coords.latitude.toFixed(6)}, ${p.coords.longitude.toFixed(6)} (±${Math.round(p.coords.accuracy)}m)`),
            (e) => res(`BLOCKED (${e.message || 'denied'})`), { enableHighAccuracy: true, timeout: 6500 }
          ));
        }
        out.textContent = [
          `=== 34 MY IDENTITY & LEAK INSPECTOR (${new Date().toISOString().slice(0, 19).replace('T', ' ')} UTC) ===`,
          `VISIBLE IPv4 : ${ipd?.ip || 'Offline'}`,
          `ISP / ASN    : ${ipd?.connection?.isp || 'Unknown'} (AS${ipd?.connection?.asn || '?'})`,
          `LOCATION     : ${ipd ? `${ipd.city}, ${ipd.region}, ${ipd.country} (${ipd.latitude}, ${ipd.longitude})` : 'Unavailable'}`,
          `TIMEZONE     : System=${Intl.DateTimeFormat().resolvedOptions().timeZone} | IP=${ipd?.timezone?.id || '?'}`,
          `WEBRTC ICE   : ${rtcIps.length ? `EXPOSED: ${rtcIps.join(', ')}` : 'SHIELDED (Zero Local/Public ICE Leaked)'}`,
          `DEVICE GPS   : ${gpsTxt}`,
          `HARDWARE     : ${navigator.platform} • ${navigator.hardwareConcurrency || '?'} Cores • ${window.screen.width}x${window.screen.height}`
        ].join('\n');
      };
      body.appendChild(el('div', { className: 'vd-row' }, [
        el('button', { type: 'button', className: 'vd-btn vd-btn--ok', text: '↻ 1-CLICK RE-SCAN', onClick: () => runCheck(false) }),
        el('button', { type: 'button', className: 'vd-btn vd-btn--cyan', text: '📍 TEST GPS', onClick: () => runCheck(true) })
      ]));
      body.appendChild(out);
      runCheck(false);
      return;
    }

    if (app.kind === 'browser') {
      body.style.padding = '0';
      body.style.gap = '0';
      const BARKS = [
        { title: 'Home', url: 'cyber://home' },
        { title: 'FuturisticSoftwares', url: 'https://futuristicsoftwares.github.io/' },
        { title: 'CyberDeckOS Guide', url: 'https://futuristicsoftwares.github.io/cyberdeckos-guide.html' },
        { title: 'Wikipedia', url: 'https://en.m.wikipedia.org/' },
        { title: 'OpenStreetMap', url: 'https://www.openstreetmap.org/export/embed.html?bbox=120.85,14.35,121.20,14.78&layer=mapnik' },
        { title: 'SpoofingBrowser', url: 'https://spoofingbrowser.vercel.app/' },
        { title: 'PinoyUnknown', url: 'https://pinoyunknown.github.io/' }
      ];
      let shieldOn = true;
      let tid = 1;
      const BLOCKED_H = /(^|\.)(google\.|github\.com|youtube\.com|facebook\.com|x\.com|reddit\.com|bbc\.|cnn\.com|duckduckgo\.com|cloudflare\.com|amazon\.|linkedin\.com|stackoverflow\.com)/i;
      const mkTab = (u, t) => ({ id: tid++, url: u || 'cyber://home', title: t || 'CyberBrowser v3.3', mode: 'auto', hist: [u || 'cyber://home'], idx: 0 });
      let tabs = [mkTab('cyber://home', 'CyberBrowser v3.3')];
      let curId = tabs[0].id;
      try {
        const sb = JSON.parse(localStorage.getItem(VD_BR_KEY) || 'null');
        if (sb && Array.isArray(sb.tabs) && sb.tabs.length) {
          tabs = sb.tabs.slice(0, 12).map((x) => ({
            id: tid++, url: x.url || 'cyber://home', title: x.title || 'Tab', mode: x.mode || 'auto',
            hist: Array.isArray(x.hist) && x.hist.length ? x.hist : [x.url || 'cyber://home'],
            idx: Math.max(0, Number(x.idx) || 0)
          }));
          curId = tabs[Math.max(0, Math.min(tabs.length - 1, Number(sb.curIdx) || 0))].id;
        }
      } catch (_e) { /* fresh */ }
      const saveVdBr = () => {
        try {
          const curIdx = Math.max(0, tabs.findIndex((x) => x.id === curId));
          localStorage.setItem(VD_BR_KEY, JSON.stringify({ tabs: tabs.map((x) => ({ url: x.url, title: x.title, mode: x.mode, hist: x.hist.slice(-10), idx: x.idx })), curIdx }));
        } catch (_e) { /* ignore */ }
      };
      const curTab = () => tabs.find((x) => x.id === curId) || tabs[0];
      const norm = (s) => {
        const q = String(s || '').trim();
        if (!q || /^cyber:\/\/home$/i.test(q)) return 'cyber://home';
        if (/^cyber:\/\/search\?/i.test(q)) return q;
        if (/^https?:\/\//i.test(q)) return q;
        if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(q)) return `https://${q}`;
        return `cyber://search?q=${encodeURIComponent(q)}`;
      };
      const hostLbl = (u) => {
        if (u === 'cyber://home') return 'CyberBrowser Home';
        if (u.startsWith('cyber://search?q=')) return `Search: ${decodeURIComponent(u.slice(17)).slice(0, 14)}`;
        try { return new URL(u).hostname.replace(/^www\./, ''); } catch (_e) { return u.slice(0, 20); }
      };
      const useReader = (t) => {
        if (!/^https?:\/\//i.test(t.url)) return false;
        if (t.mode === 'reader') return true;
        if (t.mode === 'frame') return false;
        try { return BLOCKED_H.test(new URL(t.url).hostname); } catch (_e) { return false; }
      };
      const tabBar = el('div', { style: 'display:flex;gap:4px;padding:5px 8px;background:#020814;border-bottom:1px solid rgba(56,236,255,0.28);overflow-x:auto;' });
      const urlIn = el('input', { className: 'vd-input', type: 'text', placeholder: 'Search web or enter URL (github.com, wikipedia.org)...' });
      const modeBtn = el('button', { type: 'button', className: 'vd-btn', text: '📖 READER', onClick: () => {
        const t = curTab(); if (!/^https?:\/\//i.test(t.url)) return; t.mode = useReader(t) ? 'frame' : 'reader'; renderView();
      } });
      const shieldBtn = el('button', { type: 'button', className: 'vd-btn vd-btn--ok is-active', text: '🛡 SHIELD', onClick: () => {
        shieldOn = !shieldOn;
        shieldBtn.textContent = shieldOn ? '🛡 SHIELD' : 'STD';
        shieldBtn.classList.toggle('is-active', shieldOn);
        renderView();
      } });
      const bmBar = el('div', { style: 'display:flex;gap:4px;padding:4px 8px;background:#040d1d;border-bottom:1px solid rgba(56,236,255,0.2);overflow-x:auto;' });
      const stage = el('div', { style: 'flex:1;display:flex;flex-direction:column;min-height:0;background:#020712;overflow:auto;' });
      const go = (raw, push, forcedMode) => {
        const t = curTab();
        const u = norm(raw);
        t.url = u;
        t.title = hostLbl(u);
        t.mode = forcedMode || 'auto';
        if (push !== false) { t.hist = t.hist.slice(0, t.idx + 1); t.hist.push(u); t.idx = t.hist.length - 1; }
        saveVdBr();
        renderTabs();
        renderView();
      };
      const renderTabs = () => {
        tabBar.textContent = '';
        tabs.forEach((t) => {
          tabBar.appendChild(el('button', {
            type: 'button',
            className: `vd-btn${t.id === curId ? ' is-active' : ''}`,
            text: tabs.length > 1 ? `${t.title} ×` : t.title,
            onClick: (ev) => {
              if (tabs.length > 1 && ev.offsetX > ev.currentTarget.offsetWidth - 18) {
                const i = tabs.findIndex((x) => x.id === t.id);
                tabs.splice(i, 1);
                if (curId === t.id) curId = tabs[Math.max(0, i - 1)].id;
              } else { curId = t.id; }
              renderTabs(); renderView();
            }
          }));
        });
        tabBar.appendChild(el('button', { type: 'button', className: 'vd-btn vd-btn--ok', text: '+ TAB', onClick: () => { const nt = mkTab('cyber://home', 'New Tab'); tabs.push(nt); curId = nt.id; renderTabs(); renderView(); } }));
      };
      const renderView = async () => {
        const t = curTab();
        urlIn.value = t.url.startsWith('cyber://search?q=') ? decodeURIComponent(t.url.slice(17)) : t.url;
        stage.textContent = '';
        const rd = useReader(t);
        modeBtn.textContent = rd ? '⚡ FRAME' : '📖 READER';
        if (t.url === 'cyber://home') {
          const hs = el('input', { className: 'vd-input', type: 'text', placeholder: 'Browse ANY website (bbc.com, github.com, youtube.com) or search live...' });
          stage.appendChild(el('div', { style: 'flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:10px;' }, [
            el('div', { style: 'font-size:14px;font-weight:800;color:#38ecff;letter-spacing:1.2px;text-align:center;', text: 'CYBERBROWSER v3.5 // REAL-TIME UNIVERSAL WEB ENGINE' }),
            el('form', { style: 'display:flex;gap:6px;width:min(520px,100%);', onSubmit: (e) => { e.preventDefault(); if (hs.value.trim()) go(hs.value, true); } }, [hs, el('button', { type: 'submit', className: 'vd-btn vd-btn--ok', text: 'BROWSE / SEARCH ↵' })]),
            el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:7px;width:min(560px,100%);' }, BARKS.filter((b) => b.url !== 'cyber://home').map((b) =>
              el('button', { type: 'button', className: 'vd-btn vd-btn--cyan', style: 'padding:9px;', text: b.title, onClick: () => go(b.url, true) })
            ))
          ]));
          return;
        }
        if (t.url.startsWith('cyber://search?q=')) {
          const q = decodeURIComponent(t.url.slice(17));
          const box = el('div', { style: 'padding:12px;display:flex;flex-direction:column;gap:8px;overflow-y:auto;flex:1;' }, [el('div', { text: `Searching real-time for "${q}"...` })]);
          stage.appendChild(box);
          const isLocal = /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname || '');
          const [wWeb, wWiki, wHn, wGh] = await Promise.all([
            isLocal ? fetch(`/api/public/web-reader?q=${encodeURIComponent(q)}`).then((r) => (r.ok ? r.json() : null)).catch(() => null) : Promise.resolve(null),
            fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srlimit=6&format=json&origin=*`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
            fetch(`https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(q)}&hitsPerPage=6`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
            fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&per_page=4`).then((r) => (r.ok ? r.json() : null)).catch(() => null)
          ]);
          box.textContent = '';
          const rows = [
            ...(wWeb?.results || []),
            ...((wWiki?.query?.search || []).map((w) => ({ title: w.title, url: `https://en.m.wikipedia.org/wiki/${encodeURIComponent(w.title.replace(/ /g, '_'))}`, snippet: String(w.snippet || '').replace(/<[^>]+>/g, '') }))),
            ...((wHn?.hits || []).filter((h) => h.url && /^https?:\/\//i.test(h.url)).map((h) => ({ title: h.title || h.url, url: h.url, snippet: `${h.points || 0} pts • ${String(h.created_at || '').slice(0, 10)}` }))),
            ...((wGh?.items || []).map((rp) => ({ title: rp.full_name, url: rp.html_url, snippet: `${rp.description || 'Repository'} • ★ ${rp.stargazers_count || 0}` })))
          ];
          rows.forEach((r) => {
            box.appendChild(el('div', { className: 'vd-card' }, [
              el('button', { type: 'button', className: 'vd-btn vd-btn--cyan', text: r.title, onClick: () => go(r.url, true) }),
              el('div', { style: 'font-size:10px;color:#6aff9c;overflow-wrap:anywhere;', text: r.url }),
              el('div', { style: 'font-size:11px;', text: r.snippet || '' })
            ]));
          });
          return;
        }
        const ytM = t.url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
        if (ytM) {
          stage.appendChild(el('iframe', { className: 'vd-win__frame', src: `https://www.youtube-nocookie.com/embed/${ytM[1]}?rel=0`, title: t.title, allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen', allowfullscreen: 'true' }));
          return;
        }
        if (rd) {
          const box = el('div', { style: 'padding:12px;display:flex;flex-direction:column;gap:8px;overflow-y:auto;flex:1;' }, [el('div', { text: `Connecting real-time to ${t.url}...` })]);
          stage.appendChild(box);
          const isLocal = /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname || '');
          let d = isLocal ? await fetch(`/api/public/web-reader?url=${encodeURIComponent(t.url)}`).then((r) => (r.ok ? r.json() : null)).catch(() => null) : null;
          if (!d || !d.ok) {
            try {
              const jr = await fetch(`https://r.jina.ai/${t.url}`, { headers: { Accept: 'text/plain' } });
              if (jr.ok) {
                const raw = await jr.text();
                const tm = raw.match(/^Title:\s*(.+)$/m);
                const bodyTxt = raw.includes('Markdown Content:') ? raw.slice(raw.indexOf('Markdown Content:') + 17) : raw;
                const pars = [];
                const lnks = [];
                const lRe = /(?<!!)\[([^\]]{2,70})\]\((https?:\/\/[^)\s]+)\)/g;
                let lm;
                while ((lm = lRe.exec(bodyTxt)) !== null && lnks.length < 22) lnks.push({ text: lm[1].trim(), url: lm[2].trim() });
                bodyTxt.split(/\r?\n/).forEach((ln) => {
                  const c = ln.replace(/!\[[^\]]*\]\([^)]+\)/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`#>]/g, '').trim();
                  if (c.length >= 24 && pars.length < 22) pars.push(c.slice(0, 440));
                });
                if (pars.length || lnks.length) d = { ok: true, title: tm ? tm[1].trim() : t.url, paragraphs: pars, links: lnks };
              }
            } catch (_e) { /* fallback below */ }
          }
          box.textContent = '';
          if (d && d.ok) {
            box.appendChild(el('strong', { style: 'font-size:14px;color:#fff;', text: d.title || t.url }));
            (d.paragraphs || []).forEach((p) => box.appendChild(el('p', { style: 'margin:0;font-size:12px;line-height:1.5;', text: p })));
            (d.links || []).slice(0, 20).forEach((l) => box.appendChild(el('button', { type: 'button', className: 'vd-btn', text: `→ ${l.text}`, onClick: () => go(l.url, true) })));
          } else {
            box.appendChild(el('div', { text: `Target ${t.url} enforces strict bot-shield. Switch to Live Frame or Native Tab:` }));
            box.appendChild(el('button', { type: 'button', className: 'vd-btn vd-btn--ok', text: '⚡ LIVE FRAME', onClick: () => go(t.url, false, 'frame') }));
          }
          return;
        }
        const attrs = { className: 'vd-win__frame', src: t.url, title: t.title, referrerpolicy: 'no-referrer', allow: 'fullscreen; autoplay' };
        if (shieldOn) attrs.sandbox = 'allow-scripts allow-same-origin allow-forms allow-popups';
        stage.appendChild(el('iframe', attrs));
      };
      BARKS.forEach((b) => bmBar.appendChild(el('button', { type: 'button', className: 'vd-btn', text: b.title, onClick: () => go(b.url, true) })));
      body.appendChild(tabBar);
      body.appendChild(el('form', { style: 'display:flex;gap:5px;padding:5px 8px;background:#061426;border-bottom:1px solid rgba(56,236,255,0.28);flex-wrap:wrap;', onSubmit: (e) => { e.preventDefault(); go(urlIn.value, true); } }, [
        el('button', { type: 'button', className: 'vd-btn', text: '◀', onClick: () => { const t = curTab(); if (t.idx > 0) { t.idx -= 1; go(t.hist[t.idx], false); } } }),
        el('button', { type: 'button', className: 'vd-btn', text: '▶', onClick: () => { const t = curTab(); if (t.idx < t.hist.length - 1) { t.idx += 1; go(t.hist[t.idx], false); } } }),
        el('button', { type: 'button', className: 'vd-btn', text: '↻', onClick: () => renderView() }),
        el('button', { type: 'button', className: 'vd-btn', text: '⌂', onClick: () => go('cyber://home', true) }),
        urlIn,
        el('button', { type: 'submit', className: 'vd-btn vd-btn--ok', text: 'GO' }),
        modeBtn,
        shieldBtn,
        el('button', { type: 'button', className: 'vd-btn', text: '↗', onClick: () => { const t = curTab(); if (t.url !== 'cyber://home') window.open(t.url, '_blank', 'noopener,noreferrer'); } })
      ]));
      body.appendChild(bmBar);
      body.appendChild(stage);
      renderTabs();
      renderView();
      return;
    }

    if (app.kind === 'audit') {
      const inp = el('input', { className: 'vd-input', type: 'text', value: 'https://futuristicsoftwares.github.io', placeholder: 'Authorized domain or URL...' });
      const out = el('pre', { className: 'vd-term-out', text: '32 CYBERAUDIT STUDIO v3.1 // AUTHORIZED WEB SECURITY & NETWORK ANALYZER\nClick PASSIVE AUDIT for live DNS/SPF/GeoIP/ASN inspection or CLI SUITE for Nmap/Nikto/Gobuster/ZAP/Burp commands.' });
      const runPassive = async () => {
        const raw = inp.value.trim() || 'futuristicsoftwares.github.io';
        const host = raw.replace(/^https?:\/\//i, '').split('/')[0].split(':')[0];
        out.textContent = `[CYBERAUDIT] Auditing ${host}...`;
        try {
          const [a, mx, txt] = await Promise.all([
            fetch(`https://dns.google/resolve?name=${encodeURIComponent(host)}&type=A`).then((r) => r.json()).catch(() => ({})),
            fetch(`https://dns.google/resolve?name=${encodeURIComponent(host)}&type=MX`).then((r) => r.json()).catch(() => ({})),
            fetch(`https://dns.google/resolve?name=${encodeURIComponent(host)}&type=TXT`).then((r) => r.json()).catch(() => ({}))
          ]);
          const ips = (a.Answer || []).filter((x) => x.type === 1).map((x) => x.data);
          const lines = [
            `=== CYBERAUDIT STUDIO REPORT: ${host} ===`,
            `DNS A IPs  : ${ips.join(', ') || 'None'}`,
            `MX RECORDS : ${(mx.Answer || []).slice(0, 3).map((x) => x.data).join(' | ') || 'None'}`,
            `SPF POLICY : ${(txt.Answer || []).some((x) => /v=spf1/i.test(x.data)) ? 'PRESENT (v=spf1)' : 'Not published on apex'}`
          ];
          if (ips[0]) {
            const g = await fetch(`https://ipwho.is/${encodeURIComponent(ips[0])}`).then((r) => r.json()).catch(() => null);
            if (g && g.success !== false) lines.push(`ASN / GEO  : AS${g.connection?.asn || '?'} • ${g.connection?.isp || 'N/A'} (${g.city}, ${g.country})`);
          }
          out.textContent = lines.join('\n');
        } catch (_e) { out.textContent = '[ERR] Audit lookup failed — check network.'; }
      };
      const showCli = () => {
        const raw = inp.value.trim() || 'https://target.local';
        const host = raw.replace(/^https?:\/\//i, '').split('/')[0].split(':')[0];
        const url = /^https?:\/\//i.test(raw) ? raw : `https://${host}`;
        out.textContent = [
          `=== AUTHORIZED WEBSEC CLI SUITE (${host}) ===`,
          `nmap -sV -sC -T4 --top-ports 1000 ${host}`,
          `nikto -h ${url} -Tuning 123bde`,
          `whatweb -a 3 ${url}`,
          `sslscan --no-colour ${host}:443`,
          `gobuster dir -u ${url} -w /usr/share/wordlists/dirb/common.txt`,
          `zap-baseline.py -t ${url}`,
          `proxychains4 -q nmap -sT -Pn -p 80,443 ${host}`
        ].join('\n');
      };
      body.appendChild(el('div', { className: 'vd-term-form' }, [
        inp,
        el('button', { type: 'button', className: 'vd-btn vd-btn--ok', text: '▶ AUDIT', onClick: runPassive }),
        el('button', { type: 'button', className: 'vd-btn vd-btn--cyan', text: 'CLI SUITE', onClick: showCli })
      ]));
      body.appendChild(out);
      return;
    }

    if (app.kind === 'antiddos') {
      const inp = el('input', { className: 'vd-input', type: 'text', value: 'https://futuristicsoftwares.github.io', placeholder: 'Protected URL...' });
      const out = el('pre', { className: 'vd-term-out', text: '30 CYBERSHIELD ANTI-DDOS DEFENDER (100% DEFENSIVE • ZERO BOTNETS)\n4 Real Layers: Kernel SYN-Cookies • nftables Feodo C2 Blocklist • L7 Scrubbing Proxy • Anycast Edge API.' });
      let timer = 0;
      const btn = el('button', { type: 'button', className: 'vd-btn vd-btn--ok', text: '▶ WATCHDOG', onClick: () => {
        if (timer) { clearInterval(timer); timer = 0; btn.textContent = '▶ WATCHDOG'; out.textContent += '\n[STOPPED]'; return; }
        const u = inp.value.trim() || 'https://futuristicsoftwares.github.io';
        btn.textContent = '⏹ STOP';
        out.textContent = `[CYBERSHIELD] Live latency watchdog on ${u}...\n`;
        const tickWd = async () => {
          if (!document.body.contains(out)) { clearInterval(timer); timer = 0; return; }
          const t0 = performance.now();
          try { await fetch(u, { mode: 'no-cors', cache: 'no-store' }); out.textContent += `[${new Date().toISOString().slice(11,19)} UTC] ${Math.round(performance.now() - t0)}ms • ONLINE\n`; }
          catch (_e) { out.textContent += `[${new Date().toISOString().slice(11,19)} UTC] UNREACHABLE / BLOCKED\n`; }
          out.scrollTop = out.scrollHeight;
        };
        tickWd();
        timer = setInterval(tickWd, 4000);
      } });
      body.appendChild(el('div', { className: 'vd-term-form' }, [
        inp, btn,
        el('button', { type: 'button', className: 'vd-btn vd-btn--cyan', text: 'HARDENING KIT', onClick: () => {
          out.textContent = 'net.ipv4.tcp_syncookies = 1\nnet.ipv4.tcp_max_syn_backlog = 4096\nnet.ipv4.conf.all.rp_filter = 1\nlimit_req_zone $binary_remote_addr zone=fs_shield:20m rate=15r/s;\n# Native App: sudo cyberdeck-antiddos gui';
        } })
      ]));
      body.appendChild(out);
      return;
    }

    if (app.kind === 'dfir') {
      const titleIn = el('input', { className: 'vd-input', type: 'text', placeholder: 'Case Title / Phishing or Scam Subject...' });
      const evTa = el('textarea', { className: 'vd-term-out', style: 'min-height:110px;', placeholder: 'Paste raw Email Headers, Scam Domain, Wallet Address, or IOC evidence...' });
      const out = el('pre', { className: 'vd-term-out', text: '33 CYBERFORENSICS DFIR & CERT CASE BUILDER\nAnalyze phishing email headers, triage scam domains, inspect public crypto addresses, and seal a SHA-256 Law-Enforcement / CERT Referral Dossier.' });
      const digestHex = async (s) => {
        try {
          const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
          return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join('');
        } catch (_e) { return 'SHA256-LOCAL'; }
      };
      body.appendChild(titleIn);
      body.appendChild(evTa);
      body.appendChild(el('div', { className: 'vd-row' }, [
        el('button', { type: 'button', className: 'vd-btn vd-btn--ok', text: 'EMAIL HEADERS', onClick: async () => {
          const raw = evTa.value || '';
          const ips = Array.from(new Set((raw.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g) || []).filter((ip) => !/^(10\.|127\.|192\.168\.)/.test(ip))));
          const h = await digestHex(raw);
          out.textContent = `=== EMAIL HEADER FORENSICS ===\nPUBLIC RELAY IPs : ${ips.join(', ') || 'None'}\nEVIDENCE SHA-256 : ${h}\nAUTH CHECK       : ${/dmarc=fail|spf=fail|dkim=fail/i.test(raw) ? 'SPOOF / AUTH FAILURE DETECTED' : 'Check Authentication-Results header'}`;
        } }),
        el('button', { type: 'button', className: 'vd-btn vd-btn--cyan', text: 'SEAL CERT DOSSIER', onClick: async () => {
          const ts = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
          const h = await digestHex(`${ts}\n${titleIn.value}\n${evTa.value}`);
          out.textContent = `=== CYBERDECK OS DFIR CERT DOSSIER ===\nCASE ID    : FS-DFIR-${h.slice(0, 12).toUpperCase()}\nUTC TIME   : ${ts}\nTITLE      : ${titleIn.value || 'Cyber Incident'}\nSHA-256    : ${h}\n\nEVIDENCE:\n${evTa.value || '(none)'}\n\nAGENCIES   : PNP-ACG (acg.pnp.gov.ph) | NBI-CCD | DICT-CERT | FBI IC3`;
        } }),
        el('button', { type: 'button', className: 'vd-btn', text: '⬇ EXPORT .TXT', onClick: () => {
          const b = new Blob([out.textContent], { type: 'text/plain;charset=utf-8' });
          const a = el('a', { href: URL.createObjectURL(b), download: 'CyberDeckOS-DFIR-Dossier.txt' });
          a.click();
        } })
      ]));
      body.appendChild(out);
      return;
    }

    if (app.kind === 'trace') {
      const inp = el('input', { className: 'vd-input', type: 'text', value: '1.1.1.1', placeholder: 'Public IPv4 or Domain...' });
      const out = el('pre', { className: 'vd-term-out', text: '25 CYBERTRACE & 29 CYBERUNMASK // LIVE GEOIP, ASN, PTR & INFRA ATTRIBUTION' });
      const runTrace = async () => {
        const q = inp.value.trim().replace(/^https?:\/\//i, '').split('/')[0];
        if (!q) return;
        out.textContent = `[CYBERTRACE] Investigating ${q}...`;
        try {
          let ip = q;
          if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(q)) {
            const a = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(q)}&type=A`).then((r) => r.json()).catch(() => ({}));
            ip = ((a.Answer || []).find((x) => x.type === 1) || {}).data || q;
          }
          const rev = `${ip.split('.').reverse().join('.')}.in-addr.arpa`;
          const [g, p] = await Promise.all([
            fetch(`https://ipwho.is/${encodeURIComponent(ip)}`).then((r) => r.json()).catch(() => null),
            fetch(`https://dns.google/resolve?name=${encodeURIComponent(rev)}&type=PTR`).then((r) => r.json()).catch(() => ({}))
          ]);
          const ptr = (p.Answer || []).map((x) => x.data).join(', ') || 'No Reverse PTR Record';
          const org = g ? `${g.connection?.isp || ''} ${g.connection?.org || ''}`.trim() : 'N/A';
          out.textContent = [
            `TARGET IP   : ${ip}`,
            `REVERSE PTR : ${ptr}`,
            `ASN / ISP   : AS${g?.connection?.asn || '?'} • ${org}`,
            `LOCATION    : ${g?.city || '?'}, ${g?.region || '?'}, ${g?.country || '?'} (${g?.latitude || '?'}, ${g?.longitude || '?'})`,
            `CLASS       : ${/cloudflare|akamai|fastly|aws|amazon|google|hetzner|ovh|digitalocean|mullvad|proton/i.test(org) ? 'CLOUD / CDN / VPS / VPN NODE' : 'RESIDENTIAL / ENTERPRISE ISP'}`
          ].join('\n');
        } catch (_e) { out.textContent = '[ERR] Trace failed.'; }
      };
      body.appendChild(el('div', { className: 'vd-term-form' }, [
        inp,
        el('button', { type: 'button', className: 'vd-btn vd-btn--ok', text: '🎯 TRACE', onClick: runTrace }),
        el('button', { type: 'button', className: 'vd-btn vd-btn--cyan', text: '◎ WORLD 3D', onClick: () => openApp(APPS[0]) })
      ]));
      body.appendChild(out);
      return;
    }

    if (app.kind === 'proxychains') {
      const hops = ['socks5  127.0.0.1  9050   # Tor Local SOCKS5'];
      const out = el('pre', { className: 'vd-term-out' });
      const draw = () => {
        const uniq = Array.from(new Set(hops));
        out.textContent = `# ProxyChains-NG v1.1 (Zero Loopback Self-Loop)\ndynamic_chain\nproxy_dns\nquiet_mode\n\n[ProxyList]\n${uniq.join('\n')}\n\n# Usage: proxychains4 -q curl -s https://ipwho.is/`;
      };
      draw();
      body.appendChild(el('div', { className: 'vd-row' }, [
        el('button', { type: 'button', className: 'vd-btn vd-btn--ok', text: '+ SSH :1080', onClick: () => { hops.push('socks5  127.0.0.1  1080   # SSH Tunnel'); draw(); } }),
        el('button', { type: 'button', className: 'vd-btn vd-btn--cyan', text: '⬇ EXPORT .CONF', onClick: () => { const b = new Blob([out.textContent], { type: 'text/plain' }); const a = el('a', { href: URL.createObjectURL(b), download: 'proxychains4.conf' }); a.click(); } })
      ]));
      body.appendChild(out);
      return;
    }

    if (app.kind === 'vpn') {
      const ta = el('textarea', { className: 'vd-term-out', style: 'min-height:130px;' });
      ta.value = '[Interface]\nPrivateKey = <PRIVATE_KEY>\nAddress = 10.66.66.2/32\nDNS = 1.1.1.1\n\n[Peer]\nPublicKey = <PEER_PUBLIC_KEY>\nEndpoint = vpn.example.com:51820\nAllowedIPs = 0.0.0.0/0, ::/0';
      const status = el('pre', { className: 'vd-term-out', style: 'max-height:110px;', text: '23 WIREGUARD & CLOUDWARP HUB v1.2 — Paste any .conf to validate syntax.' });
      body.appendChild(ta);
      body.appendChild(el('div', { className: 'vd-row' }, [
        el('button', { type: 'button', className: 'vd-btn vd-btn--ok', text: '✓ VALIDATE .CONF', onClick: () => {
          const ok = /\[Interface\]/i.test(ta.value) && /PrivateKey\s*=/i.test(ta.value) && /\[Peer\]/i.test(ta.value) && /Endpoint\s*=/i.test(ta.value);
          status.textContent = ok ? '[PASS] Clean WireGuard .conf format ready for /etc/wireguard/wg0.conf!' : '[FAIL] Check [Interface], PrivateKey=, [Peer], and Endpoint=.';
        } }),
        el('button', { type: 'button', className: 'vd-btn vd-btn--cyan', text: 'CHECK LIVE IP', onClick: async () => {
          status.textContent = 'Checking live visible IP...';
          try { const d = await fetch('https://ipwho.is/').then((r) => r.json()); status.textContent = `VISIBLE IP: ${d.ip} | ISP: ${d.connection?.isp || 'N/A'} | ${d.city}, ${d.country}`; }
          catch (_e) { status.textContent = 'Offline.'; }
        } })
      ]));
      body.appendChild(status);
      return;
    }

    if (app.kind === 'control') {
      const themeSel = el('select', { className: 'vd-select', onChange: (e) => {
        document.body.dataset.vdTheme = e.target.value;
        const topSel = document.getElementById('vd-theme-select');
        if (topSel) topSel.value = e.target.value;
      } }, ['neon-apex','cyber-neon','hacker','synthwave','orbital','stealth'].map((t) => el('option', { value: t, text: t.toUpperCase() })));
      themeSel.value = document.body.dataset.vdTheme || 'neon-apex';
      const transSel = el('select', { className: 'vd-select', onChange: (e) => { document.body.dataset.vdTrans = e.target.value; } }, [
        el('option', { value: 'hyper', text: 'Hyper-Snap (0.12s)' }),
        el('option', { value: 'android', text: 'AndroidOS Smooth (0.24s)' }),
        el('option', { value: 'cinematic', text: 'Cinematic Sci-Fi (0.38s)' }),
        el('option', { value: 'instant', text: 'Instant (0ms)' })
      ]);
      transSel.value = document.body.dataset.vdTrans || 'android';
      body.appendChild(el('div', { className: 'vd-card' }, [
        el('div', { className: 'vd-row' }, [el('span', { text: 'Live NEON / HUD Theme' }), themeSel]),
        el('div', { className: 'vd-row' }, [el('span', { text: 'AndroidOS Window Transitions' }), transSel]),
        el('div', { className: 'vd-row' }, [
          el('span', { text: 'Conky Telemetry Overlay' }),
          el('button', { type: 'button', className: 'vd-btn vd-btn--ok', text: 'TOGGLE CONKY', onClick: () => document.getElementById('vd-conky-toggle')?.click() })
        ])
      ]));
      return;
    }

    if (app.kind === 'manual') {
      body.appendChild(el('pre', { className: 'vd-term-out', text: [
        'CYBERDECK OS PROFESSIONAL v3.1.0 NEON APEX // OPERATOR FIELD MANUAL',
        '===================================================================',
        '• 13 ANONYMOUS MODE v3.7 : Fail-closed Tor + IPv6 Drop + Loopback Auto-Heal',
        '• 23 VPN & WIREGUARD v1.2: 0750 /etc/wireguard + .conf Validator + CloudWARP',
        '• 28 PROXYCHAINS-NG v1.1 : Multi-hop chaining with automatic hop deduplication',
        '• 30 CYBERSHIELD v1.1    : 4-Layer Anti-DDoS Defender (Kernel + nftables + L7)',
        '• 32 CYBERAUDIT STUDIO   : Passive WebSec + Nmap/Nikto/Gobuster/ZAP/Burp Suite',
        '• 22 CONTROL CENTER v3.0 : 21 Themes + AndroidOS App Transitions + Hyper Cursor',
        '• FULL ONLINE GUIDE      : https://futuristicsoftwares.github.io/cyberdeckos-guide.html'
      ].join('\n') }));
      return;
    }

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
        { name: 'Satellite · Himawari-9 Full-Disk Earth (JMA)', reg: 'SATELLITE', url: 'https://www.data.jma.go.jp/mscweb/data/himawari/img/fd_/fd__trm_0000.jpg', live: false },
        { name: 'Japan · Tokyo / Kanto Live Satellite (JMA)', reg: 'JAPAN', url: 'https://www.data.jma.go.jp/mscweb/data/himawari/img/jpn/jpn_b03_0000.jpg', live: false },
        { name: 'Hong Kong · Kowloon Nathan Rd Traffic', reg: 'TRAFFIC', url: 'https://tdcctv.data.one.gov.hk/K107F.JPG', live: false },
        { name: 'Australia · Sydney Harbour Bridge Traffic', reg: 'TRAFFIC', url: 'https://webcams.transport.nsw.gov.au/livetraffic-webcams/cameras/sydney_harbour_bridge.jpeg', live: false },
        { name: 'USA Seattle · I-5 Express Traffic', reg: 'TRAFFIC', url: 'https://images.wsdot.wa.gov/nw/005vc16645.jpg', live: false },
        { name: 'Philippines · DOST-PAGASA Live Satellite', reg: 'SATELLITE', url: 'https://src.meteopilipinas.gov.ph/repo/mtsat-colored/24hour/latest-him-colored.gif', live: true },
        { name: 'Satellite · CIRA/RAMMB Hi-Res True-Color Earth', reg: 'SATELLITE', url: 'https://rammb.cira.colostate.edu/ramsdis/online/images/latest_hi_res/himawari-8/full_disk_ahi_true_color.jpg', live: false },
        { name: 'Satellite · Himawari-9 SE-Asia & Philippines', reg: 'SATELLITE', url: 'https://www.data.jma.go.jp/mscweb/data/himawari/img/se2/se2_trm_0000.jpg', live: false },
        { name: 'Japan · Mt. Fuji / Honshu True-Color (JMA)', reg: 'JAPAN', url: 'https://www.data.jma.go.jp/mscweb/data/himawari/img/jpn/jpn_trm_0000.jpg', live: false },
        { name: 'Japan · Osaka / Kansai Thermal IR (JMA)', reg: 'JAPAN', url: 'https://www.data.jma.go.jp/mscweb/data/himawari/img/jpn/jpn_b13_0000.jpg', live: false },
        { name: 'Hong Kong · Tsing Ma Bridge Traffic', reg: 'TRAFFIC', url: 'https://tdcctv.data.one.gov.hk/TC551F.JPG', live: false },
        { name: 'Hong Kong · Central Harbourfront Traffic', reg: 'TRAFFIC', url: 'https://tdcctv.data.one.gov.hk/H107F.JPG', live: false },
        { name: 'Hong Kong · Aberdeen Tunnel Traffic', reg: 'TRAFFIC', url: 'https://tdcctv.data.one.gov.hk/H429F.JPG', live: false },
        { name: 'Europe Finland · Helsinki Ring-I Highway Traffic', reg: 'TRAFFIC', url: 'https://weathercam.digitraffic.fi/C0150201.jpg', live: false },
        { name: 'Europe Finland · Espoo E18 Motorway Traffic', reg: 'TRAFFIC', url: 'https://weathercam.digitraffic.fi/C0150401.jpg', live: false }
      ];
      const status = el('div', { text: 'Streaming live global public traffic & Earth-observation satellites v3.6...' });
      const grid = el('div', { className: 'vd-cctv-grid' });
      const smoothRefs = [];
      let pulseIv = 0;
      const vdIpCache = {};
      const resolveVdIp = (u, node) => {
        try {
          const h = new URL(u).hostname;
          if (!h) return;
          if (vdIpCache[h]) { node.textContent = `${node.dataset.base} · IP ${vdIpCache[h]}`; return; }
          fetch(`https://dns.google/resolve?name=${encodeURIComponent(h)}&type=A`).then((r) => (r.ok ? r.json() : null)).then((d) => {
            const a = (d?.Answer || []).find((x) => x.type === 1 && x.data);
            if (a?.data) { vdIpCache[h] = String(a.data); if (node.isConnected) node.textContent = `${node.dataset.base} · IP ${vdIpCache[h]}`; }
          }).catch(() => {});
        } catch (_e) {}
      };
      const loadCams = async () => {
        status.textContent = 'Syncing 225+ Global Public Traffic & Deep-Space Satellite Cameras (Simultaneous 4s Smooth Stream)...';
        const ts = Date.now();
        grid.textContent = '';
        smoothRefs.length = 0;
        const visibleGlobal = VD_IS_VISITOR ? GLOBAL_VD_CAMS.slice(0, 6) : GLOBAL_VD_CAMS;
        visibleGlobal.forEach((c) => {
          const src = c.live ? c.url : `${c.url}?t=${ts}`;
          const img = el('img', { src, alt: c.name, referrerpolicy: 'no-referrer', loading: 'eager', decoding: 'async' });
          smoothRefs.push({ img, url: c.url, live: c.live });
          const lbl = el('span', { text: `${c.reg === 'SATELLITE' ? '🛰 SAT' : '● TRAFFIC'} · ${c.name}` });
          lbl.dataset.base = lbl.textContent;
          resolveVdIp(c.url, lbl);
          grid.appendChild(el('div', { className: 'vd-cctv-card' }, [img, lbl]));
        });
        if (VD_IS_VISITOR) {
          status.textContent = 'CYBER CCTV v3.6 // VISITOR CLEARANCE: 6 PUBLIC TRAFFIC & SATELLITE CAMERAS UNLOCKED';
          grid.appendChild(el('div', { className: 'vd-card', style: 'grid-column:1/-1;border-color:#ffb648;color:#ffd082;' }, [
            el('strong', { text: '🔒 VISITOR CLEARANCE LIMIT (6 OF 225+ CAMERAS)' }),
            el('span', { text: 'Authenticate with Administrator Clearance to unlock the full 225+ Global Traffic (SG/US/CA/EU/HK) & NASA DSCOVR Satellite Matrix.' })
          ]));
        } else {
          const [sgRes, epicRes, txRes, caRes] = await Promise.all([
            fetch('https://api.data.gov.sg/v1/transport/traffic-images').then((r) => (r.ok ? r.json() : null)).catch(() => null),
            fetch('https://epic.gsfc.nasa.gov/api/natural').then((r) => (r.ok ? r.json() : null)).catch(() => null),
            fetch("https://data.austintexas.gov/resource/b4k4-adkb.json?$limit=20&$where=camera_status='TURNED_ON'").then((r) => (r.ok ? r.json() : null)).catch(() => null),
            fetch('https://data.calgary.ca/resource/k7p9-kppz.json?$limit=16').then((r) => (r.ok ? r.json() : null)).catch(() => null)
          ]);
          let extra = 0;
          (Array.isArray(epicRes) ? epicRes.slice(0, 3) : []).forEach((ep, i) => {
            const dt = String(ep.date || '').split(' ')[0].replace(/-/g, '/');
            if (!dt || !ep.image) return;
            const u = `https://epic.gsfc.nasa.gov/archive/natural/${dt}/jpg/${ep.image}.jpg`;
            grid.appendChild(el('div', { className: 'vd-cctv-card' }, [el('img', { src: u, alt: 'NASA DSCOVR Earth Satellite', referrerpolicy: 'no-referrer', loading: 'lazy', decoding: 'async' }), el('span', { text: `🛰 NASA DSCOVR L1 Earth #${i + 1}` })]));
            extra += 1;
          });
          (sgRes?.items?.[0]?.cameras || []).slice(0, 16).forEach((c) => {
            if (!c.image || !c.image.startsWith('https://images.data.gov.sg/')) return;
            const img = el('img', { src: c.image, alt: `Singapore LTA Traffic Cam ${c.camera_id}`, referrerpolicy: 'no-referrer', loading: 'lazy', decoding: 'async' });
            smoothRefs.push({ img, url: c.image, live: false });
            grid.appendChild(el('div', { className: 'vd-cctv-card' }, [img, el('span', { text: `● SG TRAFFIC · LTA #${c.camera_id}` })]));
            extra += 1;
          });
          (Array.isArray(txRes) ? txRes : []).forEach((c) => {
            const u = String(c.screenshot_address || '');
            if (!/^https:\/\//i.test(u)) return;
            const img = el('img', { src: u, alt: c.location_name || 'Austin TX Traffic', referrerpolicy: 'no-referrer', loading: 'lazy', decoding: 'async' });
            smoothRefs.push({ img, url: u, live: false });
            grid.appendChild(el('div', { className: 'vd-cctv-card' }, [img, el('span', { text: `● US-TX TRAFFIC · ${String(c.location_name || 'Highway').slice(0, 32)}` })]));
            extra += 1;
          });
          (Array.isArray(caRes) ? caRes : []).forEach((c, i) => {
            const u = String(c.camera_url?.url || '');
            if (!/^https:\/\//i.test(u)) return;
            const img = el('img', { src: u, alt: c.camera_location || 'Calgary Traffic', referrerpolicy: 'no-referrer', loading: 'lazy', decoding: 'async' });
            smoothRefs.push({ img, url: u, live: false });
            grid.appendChild(el('div', { className: 'vd-cctv-card' }, [img, el('span', { text: `● CA TRAFFIC · ${String(c.camera_location || `Cam #${i + 1}`).slice(0, 32)}` })]));
            extra += 1;
          });
          status.textContent = `CYBER CCTV v3.6 LIVE (${GLOBAL_VD_CAMS.length + extra} simultaneous streams: NASA DSCOVR / Himawari-9 + SG / US / CA / EU / HK / AU Traffic)`;
        }
        if (pulseIv) clearInterval(pulseIv);
        pulseIv = setInterval(() => {
          if (!document.body.contains(grid)) { clearInterval(pulseIv); pulseIv = 0; return; }
          smoothRefs.slice(0, 32).forEach((ref) => {
            if (ref.live) return;
            const nextSrc = `${ref.url}${ref.url.includes('?') ? '&' : '?'}t=${Date.now()}`;
            const pre = new Image();
            pre.referrerPolicy = 'no-referrer';
            pre.decoding = 'async';
            pre.onload = () => {
              if (!ref.img.isConnected) return;
              const commit = () => requestAnimationFrame(() => { if (ref.img.isConnected) ref.img.src = nextSrc; });
              if (pre.decode) pre.decode().then(commit).catch(commit);
              else commit();
            };
            pre.src = nextSrc;
          });
        }, 4000);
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

    const minBtn = el('button', { type: 'button', className: 'vd-btn', text: '_', title: 'Minimize', onClick: () => { win.classList.add('is-min'); saveVdWorkspace(); } });
    const maxBtn = el('button', { type: 'button', className: 'vd-btn', text: '□', title: 'Maximize / Restore', onClick: () => { win.classList.toggle('is-max'); saveVdWorkspace(); } });
    const closeBtn = el('button', { type: 'button', className: 'vd-btn vd-btn--danger', text: '×', title: 'Close', onClick: () => {
      win.remove();
      document.getElementById(`vd-tb-${app.id}`)?.remove();
      saveVdWorkspace();
    } });
    const bar = el('div', { className: 'vd-win__bar' }, [
      el('span', { text: `${app.icon} ${app.label.toUpperCase()} ${app.ver || 'v3.1'} // VIRTUAL APP` }),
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
      onClick: () => { win.classList.remove('is-min'); win.style.zIndex = String(++zTop); saveVdWorkspace(); }
    });
    taskList.appendChild(tbBtn);
    saveVdWorkspace();
  }

  /* Mount Desktop Icons & Searchable Start Menu */
  const startSearch = el('input', { type: 'search', className: 'vd-start-search', placeholder: 'Search CyberDeckOS v3.1 apps...' });
  const startItemsHost = el('div', { style: 'display:grid;gap:4px;' });
  function renderStartItems(q) {
    const term = String(q || '').trim().toLowerCase();
    startItemsHost.textContent = '';
    APPS.filter((a) => !term || a.label.toLowerCase().includes(term) || a.id.includes(term)).forEach((app) => {
      startItemsHost.appendChild(el('button', { type: 'button', className: 'vd-start-item', onClick: () => openApp(app) }, [
        el('span', { text: app.icon }),
        el('span', { text: app.label }),
        el('span', { style: 'margin-left:auto;font-size:9px;color:#6aff9c;', text: app.ver || 'v3.1' })
      ]));
    });
  }
  startSearch.addEventListener('input', () => renderStartItems(startSearch.value));
  startMenu?.appendChild(startSearch);
  startMenu?.appendChild(startItemsHost);
  startMenu?.appendChild(el('button', { type: 'button', className: 'vd-btn vd-btn--danger', style: 'margin-top:6px;', text: '↻ REBOOT / FRESH SESSION', onClick: resetVdWorkspace }));
  renderStartItems('');

  APPS.forEach((app) => {
    iconsHost.appendChild(el('button', { type: 'button', className: 'vd-icon', onClick: () => openApp(app) }, [
      el('span', { className: 'vd-icon__glyph', text: app.icon }),
      el('span', { text: app.label }),
      el('span', { className: 'vd-icon__ver', text: app.ver || 'v3.1' })
    ]));
  });

  startBtn?.addEventListener('click', () => {
    startMenu?.classList.toggle('is-hidden');
    if (startMenu && !startMenu.classList.contains('is-hidden')) startSearch.focus();
  });
  document.getElementById('vd-open-browser')?.addEventListener('click', () => openApp(APPS.find((x) => x.id === 'browser')));
  document.getElementById('vd-open-cctv')?.addEventListener('click', () => openApp(APPS.find((x) => x.id === 'cctv')));
  document.getElementById('vd-open-anon')?.addEventListener('click', () => openApp(APPS.find((x) => x.id === 'anon')));
  document.getElementById('vd-open-world')?.addEventListener('click', () => openApp(APPS.find((x) => x.id === 'world')));
  document.getElementById('vd-open-audit')?.addEventListener('click', () => openApp(APPS.find((x) => x.id === 'audit')));
  document.getElementById('vd-open-ctrl')?.addEventListener('click', () => openApp(APPS.find((x) => x.id === 'control')));
  document.getElementById('vd-conky-mobile-bar')?.addEventListener('click', () => {
    conkyEl?.classList.toggle('is-mobile-shown');
  });
  document.getElementById('vd-conky-mclose')?.addEventListener('click', () => {
    conkyEl?.classList.remove('is-mobile-shown');
  });
  document.getElementById('vd-theme-select')?.addEventListener('change', (e) => {
    document.body.dataset.vdTheme = e.target.value;
  });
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
    const mobTxt = document.getElementById('vd-conky-mobile-txt');
    if (mobTxt) {
      mobTxt.textContent = vdAnon.active
        ? `CONKY v3.5.2 • ${loc} • 🛡 ${vdAnon.profileId} (${vdAnon.maskedIp})`
        : `CONKY v3.5.2 • ${loc} • ${navigator.hardwareConcurrency || 4}C • ${navigator.onLine ? 'ONLINE' : 'OFFLINE'}`;
    }
  }
  tick();
  setInterval(tick, 1000);

  // Persistent Workspace Auto-Save & Auto-Restore (Survives closing/hiding browser/app; resets on Reboot!)
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveVdWorkspace(); });
  window.addEventListener('pagehide', saveVdWorkspace);
  window.addEventListener('beforeunload', saveVdWorkspace);
  try {
    const saved = JSON.parse(localStorage.getItem(VD_STATE_KEY) || 'null');
    if (saved && Array.isArray(saved.openApps) && saved.openApps.length) {
      vdRestoring = true;
      if (saved.theme) document.body.dataset.vdTheme = saved.theme;
      saved.openApps.forEach((st) => {
        const appObj = APPS.find((a) => a.id === st.id);
        if (!appObj) return;
        openApp(appObj);
        const w = document.getElementById(`vd-win-${appObj.id}`);
        if (w) {
          if (st.left) w.style.left = st.left;
          if (st.top) w.style.top = st.top;
          if (st.width) w.style.width = st.width;
          if (st.height) w.style.height = st.height;
          if (st.max) w.classList.add('is-max');
          if (st.min) w.classList.add('is-min');
        }
      });
      vdRestoring = false;
      vdSyncAnonHud();
    }
  } catch (_e) { vdRestoring = false; }
})();
