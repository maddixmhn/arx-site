/* Each stop along the path lights one tower. */
(() => {
  "use strict";
  const root = document.documentElement, home = document.body.dataset.page === "home", calm = matchMedia("(prefers-reduced-motion:reduce)").matches, c = document.getElementById("fort"), TAU = Math.PI * 2;
  document.getElementById("lang").onclick = () => { const fa = root.lang !== "fa"; root.lang = fa ? "fa" : "en"; root.dir = fa ? "rtl" : "ltr"; try { localStorage.lang = root.lang; } catch { /* not kept */ } };
  const count = Number(document.body.dataset.count);
  if (!c) return; const g = c.getContext("2d"); let W = 0, D = 1, hover = -1, t = 0; const size = () => { D = Math.min(2, devicePixelRatio || 1); W = c.clientWidth; c.width = c.height = W * D; }; addEventListener("resize", size); size();
  const me = +(document.querySelector(".one")?.dataset.i ?? 0), want = home ? 0 : -me * TAU / count; let turn = want; try { const last = sessionStorage.turn; if (last != null && !calm) { turn = +last; while (turn - want > Math.PI) turn -= TAU; while (want - turn > Math.PI) turn += TAU; } sessionStorage.turn = want; } catch { /* no memory */ }
  document.querySelectorAll("[data-product]").forEach((a, i) => { a.onpointerenter = a.onfocus = () => { hover = i; }; a.onpointerleave = a.onblur = () => { hover = -1; }; });
  const lit = Array(count).fill(0), P = [[-.62, .86], [-.3, .84], [-.24, .93], [0, 1.1], [.24, .93], [.3, .84], [.62, .86]];
  const tower = (i, r, a) => P.map(([u, k]) => { const x = a + i / count * TAU + u * Math.PI / count - Math.PI / 2; return [Math.cos(x) * r * k, Math.sin(x) * r * k]; }), line = (l, close) => { g.beginPath(); l.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); g.stroke(); }, ring = (r, a) => line(Array.from({ length: count }, (_, i) => tower(i, r, a)).flat(), true);
  function draw() {
    turn += (want - turn) * (calm ? 1 : .055); if (!calm) t += .0011; const R = W * (home ? .29 : .4); g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, W); g.translate(W / 2, W / 2); g.strokeStyle = g.fillStyle = "#fafafa"; g.lineJoin = "miter";
    g.lineWidth = 1.5; g.globalAlpha = .95; ring(R, turn); g.lineWidth = 1; g.globalAlpha = .4; ring(R * .93, turn); g.globalAlpha = .75; ring(R * .66, turn + Math.PI / count + Math.sin(t) * .03); g.globalAlpha = .28; ring(R * .6, turn + Math.PI / count + Math.sin(t) * .03);
    for (let i = 0; i < count; i++) { const on = home ? hover === i : me === i; lit[i] += ((on ? 1 : 0) - lit[i]) * (calm ? 1 : .12); const l = tower(i, R, turn); if (lit[i] > .01) { g.globalAlpha = lit[i]; g.beginPath(); l.slice(1, 6).forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); } g.globalAlpha = .16 + lit[i] * .6; const a = turn + i / count * TAU - Math.PI / 2; line([[Math.cos(a) * R * .3, Math.sin(a) * R * .3], [Math.cos(a) * R * .84, Math.sin(a) * R * .84]]); }
    /* Guards walk the wall. */ for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + t * (i % 2 ? 2 : -1.4), r = R * (i % 2 ? .885 : .63); g.globalAlpha = .85; g.fillRect(Math.cos(a) * r - 1.5, Math.sin(a) * r - 1.5, 3, 3); }
    g.globalAlpha = 1; const b = R * .13, m = b / 3; g.beginPath(); [[-b, b], [-b, -b], [-b + m * 1.2, -b], [-b + m * 1.2, -b + m], [-m * .6, -b + m], [-m * .6, -b], [m * .6, -b], [m * .6, -b + m], [b - m * 1.2, -b + m], [b - m * 1.2, -b], [b, -b], [b, b], [m * .7, b], [m * .7, b * .2], [-m * .7, b * .2], [-m * .7, b]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill();
    if (calm && Math.abs(want - turn) < .001 && !lit.some((x) => x > .01 && x < .99)) return setTimeout(() => requestAnimationFrame(draw), 120); if (document.hidden) return document.addEventListener("visibilitychange", () => requestAnimationFrame(draw), { once: true }); requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
