/* Background + mouse effects. Turn any effect on/off or tune it in FX below. */
(function () {
  const FX = { particles: true, count: 70, link: 130, ripple: true, trail: true, cursor: true, glow: true };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  if (reduce) return;
  const el = (tag, cls) => { const e = document.createElement(tag); e.className = cls; document.body.appendChild(e); return e; };
  let mx = -999, my = -999;

  /* 1. Floating particle network */
  if (FX.particles) {
    const cv = el("canvas", "fx-canvas"), g = cv.getContext("2d");
    let W, H, P = [];
    const size = () => {
      W = cv.width = innerWidth; H = cv.height = innerHeight;
      const n = Math.round(FX.count * Math.min(1, (W * H) / 1000000)) + 18;
      P = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4, r: Math.random() * 1.4 + .8 }));
    };
    size(); addEventListener("resize", size);
    (function loop() {
      if (!document.hidden) {
        g.clearRect(0, 0, W, H);
        for (let i = 0; i < P.length; i++) {
          const a = P[i]; a.x += a.vx; a.y += a.vy;
          if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1;
          const dm = Math.hypot(a.x - mx, a.y - my);
          if (dm < 110) { a.x += (a.x - mx) / dm * 1.2; a.y += (a.y - my) / dm * 1.2; }
          g.fillStyle = "rgba(0,238,255,.75)"; g.beginPath(); g.arc(a.x, a.y, a.r, 0, 6.283); g.fill();
          for (let j = i + 1; j < P.length; j++) {
            const b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < FX.link) { g.strokeStyle = "rgba(0,238,255," + (.22 * (1 - d / FX.link)) + ")"; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
          }
          if (dm < 170) { g.strokeStyle = "rgba(0,238,255," + (.45 * (1 - dm / 170)) + ")"; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(mx, my); g.stroke(); }
        }
      }
      requestAnimationFrame(loop);
    })();
  }

  /* 2. Ripples (click / tap + mouse trail) */
  const ring = (x, y, s, ms) => {
    const r = el("span", "rp"); r.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + s + "px;height:" + s + "px;animation-duration:" + ms + "ms";
    setTimeout(() => r.remove(), ms);
  };
  if (FX.ripple) addEventListener("pointerdown", e => { ring(e.clientX, e.clientY, 190, 950); setTimeout(() => ring(e.clientX, e.clientY, 110, 750), 130); });
  let lt = 0, lx = 0, ly = 0;

  /* 3. Cursor glow + following ring (mouse devices only) */
  const glow = FX.glow && fine ? el("div", "fx-glow") : null;
  const cur = FX.cursor && fine ? el("div", "fx-cur") : null;
  let cx = 0, cy = 0;
  addEventListener("pointermove", e => {
    mx = e.clientX; my = e.clientY;
    if (glow) glow.style.transform = "translate(" + (mx - 210) + "px," + (my - 210) + "px)";
    if (cur) cur.classList.toggle("big", !!e.target.closest("a,button,input,textarea,.pj,.sv"));
    const now = performance.now();
    if (FX.trail && fine && now - lt > 120 && Math.hypot(mx - lx, my - ly) > 26) { ring(mx, my, 56, 700); lt = now; lx = mx; ly = my; }
  });
  if (cur) (function f() { cx += (mx - cx) * .18; cy += (my - cy) * .18; cur.style.transform = "translate(" + (cx - 17) + "px," + (cy - 17) + "px)"; requestAnimationFrame(f); })();
})();
