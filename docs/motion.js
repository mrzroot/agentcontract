// Hero motion for agentcontract: a v1 -> v2 tool-schema diff of field rows with a fuzz probe; the pointer traces a field, a click makes a breaking type change that the diff gate blocks.
(() => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'site-motion';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;border-radius:inherit';
  hero.style.position = 'relative';
  hero.style.isolation = 'isolate';
  hero.prepend(canvas);
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = { x: 0.5, y: 0.5, inside: false };
  let w = 0, h = 0, raf = 0, visible = true, t = 0;
  const color = (name, fb) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fb;

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  // --- subject-specific state and drawing ---
  const N = 6; // rows 0..N-1 are fields in both versions; row N exists only in v2 (an additive optional field: not breaking)
  const fields = Array.from({ length: N + 1 }, () => ({ k: 0.3 + Math.random() * 0.25, ty: 0.18 + Math.random() * 0.17 }));
  let broken = -1, hold = 0;

  function field(x, y, wd, bh, f, c1, c2, a, shake) {
    const dx = shake ? (Math.random() - 0.5) * 6 : 0, tw = wd * (shake ? f.ty * 0.45 : f.ty);
    ctx.globalAlpha = a; ctx.fillStyle = c1; ctx.fillRect(x + dx, y, wd * f.k, bh); // property name
    ctx.fillStyle = c2; ctx.fillRect(x + wd - tw + dx, y, tw, bh); // property type
  }

  function draw() {
    const accent = color('--accent', '#f2b84b'), alt = color('--accent2', '#d9822b'), bad = color('--bad', '#f87171'), ok = color('--ok', '#34d399'), muted = color('--muted', '#b6a897');
    ctx.clearRect(0, 0, w, h);
    if (hold > 0 && --hold === 0) broken = -1;
    const rowH = Math.min(h / (N + 3), 26), colW = Math.min(w * 0.17, 140), gapX = Math.min(w * 0.1, 80), bh = rowH * 0.45;
    const x2 = w - colW - 18, x1 = x2 - gapX - colW, y0 = (h - rowH * (N + 2)) / 2;
    const hover = pointer.inside ? Math.floor((pointer.y * h - y0) / rowH) : -1, probe = Math.floor(t / 50) % N;
    ctx.lineWidth = 1; ctx.strokeStyle = muted; ctx.globalAlpha = 0.14; // the two schema documents
    ctx.strokeRect(x1 - 8, y0 - 8, colW + 16, rowH * N + 8);
    ctx.strokeRect(x2 - 8, y0 - 8, colW + 16, rowH * (N + 1) + 8);
    for (let i = 0; i <= N; i++) {
      const y = y0 + i * rowH, br = i === broken, a = i === hover ? 0.4 : 0.2, cy = y + bh / 2;
      if (i === N) { field(x2, y, colW, bh, fields[i], ok, ok, a * 0.8, false); continue; }
      field(x1, y, colW, bh, fields[i], accent, alt, a, false);
      field(x2, y, colW, bh, fields[i], accent, br ? bad : alt, br ? 0.5 : a, br);
      ctx.strokeStyle = br ? bad : muted; ctx.globalAlpha = br ? 0.5 : a; ctx.setLineDash(br ? [4, 5] : []);
      ctx.beginPath(); ctx.moveTo(x1 + colW + 4, cy); ctx.lineTo(x2 - 4, cy); ctx.stroke(); ctx.setLineDash([]);
      if (i === probe && !br) { // boundary fuzzer probe crossing the contract
        ctx.fillStyle = accent; ctx.globalAlpha = 0.45;
        ctx.beginPath(); ctx.arc(x1 + colW + 4 + ((t % 50) / 50) * (gapX - 8), cy, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    const gy = y0 + rowH * (N + 1) + 10; // the diff gate: green when compatible, red pulse when a breaking change lands
    ctx.fillStyle = broken >= 0 ? bad : ok; ctx.globalAlpha = broken >= 0 ? 0.3 + 0.2 * Math.sin(t / 4) : 0.2;
    ctx.fillRect(x1 - 8, gy, x2 + colW - x1 + 16, 3);
    ctx.globalAlpha = 1;
  }

  function loop() {
    raf = 0;
    if (!visible || document.hidden || reduced.matches) return;
    t++; draw();
    raf = requestAnimationFrame(loop);
  }
  const start = () => { if (!raf) raf = requestAnimationFrame(loop); };

  hero.addEventListener('pointermove', e => {
    const b = hero.getBoundingClientRect();
    pointer.x = (e.clientX - b.left) / b.width; pointer.y = (e.clientY - b.top) / b.height; pointer.inside = true;
  });
  hero.addEventListener('pointerleave', () => { pointer.inside = false; });
  hero.addEventListener('pointerdown', () => { broken = Math.floor(Math.random() * N); hold = 120; if (reduced.matches) draw(); });
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); }).observe(hero);
  document.addEventListener('visibilitychange', start);
  reduced.addEventListener('change', () => { draw(); start(); });
  resize(); start();
})();
