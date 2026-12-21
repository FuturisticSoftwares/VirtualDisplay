(() => {
  'use strict';

  const bootEl = document.getElementById('vd-boot');
  const bootLog = document.getElementById('vd-boot-log');
  const bootFill = document.getElementById('vd-boot-fill');
  const bootSkip = document.getElementById('vd-boot-skip');
  const iconsHost = document.getElementById('vd-icons');
  const winHost = document.getElementById('vd-windows');
  const taskList = document.getElementById('vd-task-list');
  const viewport = document.getElementById('vd-viewport');
  const resSelect = document.getElementById('vd-res-select');
  const resReadout = document.getElementById('vd-res-readout');
  const bgInput = document.getElementById('vd-bg-input');
  const bgVideo = document.getElementById('vd-bg-video');
  const bgImg = document.getElementById('vd-bg-img');

  const BOOT_LINES = [
    '[  0.000] CyberDeckOS PROFESSIONAL // Virtual Screen Display Monitor-01',
    '[  0.241] Initializing zero-leak loopback display compositor...',
    '[  0.588] Mounting borderless holographic HUD icon array [OK]',
    '[  0.912] Starting Conky telemetry HUD (CPU, RAM, UTC, Net) [OK]',
    '[  1.340] Linking WORLD 3D Earth & Cyber-Orbital OSINT endpoint [OK]',
    '[  1.890] Linking CyberBrowser v2.0 & CyberKeyboard Floating RGB [OK]',
    '[  2.420] Verifying GitHub FuturisticSoftwares update channels [OK]',
    '[  2.950] CyberDeckOS Virtual Display Monitor-01 READY.'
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
    const stepMs = 210;
    const timer = setInterval(() => {
      if (bootDone) { clearInterval(timer); return; }
      if (i < BOOT_LINES.length) {
        if (bootLog) bootLog.textContent += BOOT_LINES[i] + '\n';
        if (bootFill) bootFill.style.width = `${Math.round(((i + 1) / BOOT_LINES.length) * 100)}%`;
        i++;
      } else {
        clearInterval(timer);
        setTimeout(finishBoot, 250);
      }
    }, stepMs);
  })();

  const APPS = [
    { id: 'world', label: 'CyberWorld 3D', icon: '◎', url: 'http://127.0.0.1:8765/index.html' },
    { id: 'cctv', label: 'Public CCTV', icon: '◉', url: '../CyberDeck-PUBLIC-CCTV/index.html' },
    { id: 'keyboard', label: 'CyberKeyboard', icon: '⌨', url: '../CyberKeyboard-FloatingUI/index.html' },
    { id: 'terminal', label: 'TerminalDeck', icon: '>_', text: 'CyberDeckOS Virtual Terminal ready.\nUse Konsole or TerminalDeck-WebUI for full shell commands.' },
    { id: 'spoofing', label: 'SpoofingBrowser', icon: '◈', url: 'https://spoofingbrowser.vercel.app/' },
    { id: 'portal', label: 'PinoyUnknown', icon: '✦', url: 'https://pinoyunknown.github.io/' },
    { id: 'notes', label: 'CyberPad', icon: '▤', editable: true },
    { id: 'sysmon', label: 'SysMon HUD', icon: '∿', sysmon: true },
    { id: 'updater', label: 'GitHub Sync', icon: '↻', updater: true }
  ];

  let zTop = 10;
  let winCount = 0;

  function openApp(app) {
    const existing = document.getElementById(`vd-win-${app.id}`);
    if (existing) {
      existing.style.zIndex = String(++zTop);
      return;
    }
    const win = document.createElement('section');
    win.id = `vd-win-${app.id}`;
    win.className = 'vd-win';
    win.style.left = `${220 + (winCount % 4) * 32}px`;
    win.style.top = `${24 + (winCount % 4) * 28}px`;
    win.style.zIndex = String(++zTop);
    winCount++;

    const bar = document.createElement('div');
    bar.className = 'vd-win__bar';
    const title = document.createElement('span');
    title.textContent = `${app.icon} ${app.label.toUpperCase()} // VIRTUAL APP`;
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'vd-btn';
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => {
      win.remove();
      const tb = document.getElementById(`vd-tb-${app.id}`);
      if (tb) tb.remove();
    });
    bar.appendChild(title);
    bar.appendChild(closeBtn);
    win.appendChild(bar);

    const body = document.createElement('div');
    body.className = 'vd-win__body';
    if (app.url) {
      body.style.padding = '0';
      const frame = document.createElement('iframe');
      frame.className = 'vd-win__frame';
      frame.src = app.url;
      frame.title = app.label;
      frame.referrerPolicy = 'no-referrer';
      body.appendChild(frame);
    } else if (app.editable) {
      const ta = document.createElement('textarea');
      ta.style.width = '100%';
      ta.style.height = '100%';
      ta.style.background = '#02060e';
      ta.style.color = '#6aff9c';
      ta.style.border = '1px solid #194d66';
      ta.style.fontFamily = 'inherit';
      ta.style.padding = '8px';
      ta.placeholder = 'CyberPad tactical scratchpad (local session only)...';
      body.appendChild(ta);
    } else if (app.sysmon) {
      const pre = document.createElement('pre');
      pre.textContent = [
        `PLATFORM     : ${navigator.platform || 'CyberDeckOS'}`,
        `CPU CORES    : ${navigator.hardwareConcurrency || 4}`,
        `VIEWPORT     : ${window.innerWidth} x ${window.innerHeight}`,
        `ONLINE STATE : ${navigator.onLine ? 'ONLINE' : 'OFFLINE'}`,
        `REPO SYNC    : https://github.com/FuturisticSoftwares/VirtualDisplay`
      ].join('\n');
      body.appendChild(pre);
    } else if (app.updater) {
      const info = document.createElement('pre');
      info.textContent = 'Checking latest FuturisticSoftwares GitHub commits...';
      body.appendChild(info);
      fetch('https://api.github.com/orgs/FuturisticSoftwares/repos?sort=updated&per_page=8')
        .then((r) => r.json())
        .then((list) => {
          if (!Array.isArray(list)) { info.textContent = 'GitHub API rate-limited; retry shortly.'; return; }
          info.textContent = list.map((r) => `[SYNC READY] ${r.full_name} (${r.default_branch}) — updated ${r.updated_at}`).join('\n');
        })
        .catch(() => { info.textContent = 'Offline mode: GitHub sync requires internet connectivity.'; });
    } else {
      const pre = document.createElement('pre');
      pre.textContent = app.text || '';
      body.appendChild(pre);
    }
    win.appendChild(body);
    winHost.appendChild(win);

    // Drag with magnetic edge snap
    let drag = false;
    let dx = 0;
    let dy = 0;
    bar.addEventListener('pointerdown', (e) => {
      if (e.target === closeBtn) return;
      drag = true;
      win.style.zIndex = String(++zTop);
      const r = win.getBoundingClientRect();
      dx = e.clientX - r.left;
      dy = e.clientY - r.top;
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener('pointermove', (e) => {
      if (!drag) return;
      let nx = e.clientX - dx;
      let ny = e.clientY - dy;
      if (nx < 18) nx = 0;
      if (ny < 18) ny = 0;
      win.style.left = `${Math.max(0, nx)}px`;
      win.style.top = `${Math.max(0, ny)}px`;
    });
    bar.addEventListener('pointerup', () => { drag = false; });

    const tbBtn = document.createElement('button');
    tbBtn.id = `vd-tb-${app.id}`;
    tbBtn.type = 'button';
    tbBtn.className = 'vd-btn';
    tbBtn.textContent = app.label;
    tbBtn.addEventListener('click', () => { win.style.zIndex = String(++zTop); });
    taskList.appendChild(tbBtn);
  }

  APPS.forEach((app) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'vd-icon';
    const g = document.createElement('span');
    g.className = 'vd-icon__glyph';
    g.textContent = app.icon;
    const lbl = document.createElement('span');
    lbl.textContent = app.label;
    btn.appendChild(g);
    btn.appendChild(lbl);
    btn.addEventListener('click', () => openApp(app));
    iconsHost.appendChild(btn);
  });

  document.getElementById('vd-open-world')?.addEventListener('click', () => openApp(APPS[0]));
  document.getElementById('vd-full-btn')?.addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });
  document.getElementById('vd-tile-btn')?.addEventListener('click', () => {
    const wins = Array.from(winHost.querySelectorAll('.vd-win'));
    wins.forEach((w, idx) => {
      w.style.left = `${210 + (idx % 2) * 440}px`;
      w.style.top = `${14 + Math.floor(idx / 2) * 320}px`;
      w.style.width = '430px';
      w.style.height = '310px';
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

  const startMs = Date.now();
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
