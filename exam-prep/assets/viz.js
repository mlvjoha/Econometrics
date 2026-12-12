/* Interactive SVG visualizations. Each widget: VIZ[name](container). */
(function () {
  const S = window.Stats, F = S.fmt;
  const NS = 'http://www.w3.org/2000/svg';

  // ---------- datasets from the course files ----------
  const DATA = {
    // ecmt-lec5.pdf p.3-6 scatter "Cookies eaten vs Level of happiness" (points read from the slide figure)
    cookies: { x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], y: [0.5, 2, 1, 2.5, 3, 1.5, 2, 2.5, 2, 3] },
    // Excel_Instruction sheet 1
    bus: [6, 5, 33, 6, 17, 6, 18, 6, 27, 1, 14, 7, 11, 8, 22, 1, 7, 4, 15, 19, 20, 17, 14, 12, 7, 6, 4, 3, 8, 14, 1, 9, 2, 17, 14, 3, 2, 9, 19, 2, 10, 3, 11, 14, 6, 7, 12, 7, 3, 11],
    // Excel_Instruction sheet 4
    weights: [204, 187, 271, 175, 196, 224, 214, 306, 210, 235, 331, 241, 231, 180, 180, 220, 224, 298, 304, 235, 207, 223, 197, 203, 218, 213, 304, 192, 247, 199, 199, 202, 188, 200, 160, 320, 290, 216, 185, 224, 198, 195, 296, 211, 249, 207, 263, 226, 218, 259, 181, 250, 198, 181, 195, 225, 206, 286, 294, 247, 285, 237, 209, 309, 231, 282, 299, 308, 284, 181, 314, 311, 237, 205, 286, 186, 173, 175, 219, 220, 292, 244, 303, 282, 236, 271, 226, 318, 237, 293, 218, 217, 218, 295, 301, 185, 216, 195, 220, 269, 265, 183, 208, 260, 184, 219, 200, 210, 200, 247],
    // Excel_Instruction sheet 3 (43 metro areas)
    metro: {
      names: ['ATLANTA', 'BALTIMORE', 'BIRMINGHAM', 'BOSTON', 'BUFFALO', 'CHARLOTTE', 'CHICAGO', 'CINCINNATI', 'CLEVELAND', 'COLUMBUS', 'DALLAS', 'DENVER', 'DETROIT', 'HARTFORD', 'HOUSTON', 'INDIANAPOLIS', 'KANSASCITY', 'LOSANGELES', 'MEMPHIS', 'MIAMI', 'MILWAUKEE', 'MINNEAPOLISSTPAUL', 'NEWORLEANS', 'NEWYORK', 'NORFOLK', 'OKLAHOMACITY', 'PHILADELPHIA', 'PHOENIX', 'PITTSBURGH', 'PORTLAND', 'PROVIDENCE', 'SACRAMENTO', 'SALTLAKECITY', 'SANANTONIO', 'SANBERNADINO', 'SANDIEGO', 'SANFRANCISCO', 'SANJOSE', 'SANTAANA', 'SEATTLE', 'STLOUIS', 'TAMPA', 'WASHINGTONDC'],
      inc: [44.971, 51.15, 39.778, 59.943, 31.59, 43.66, 45.06, 38.51, 42.26, 43.7, 40.7, 50.73, 37.76, 51.47, 48.17, 46.99, 42.94, 56.92, 41.92, 40.27, 44.92, 50.23, 49.81, 53.71, 36.45, 34.56, 46.79, 40.06, 38.65, 45.61, 34.07, 38.89, 45.61, 31.94, 34.12, 53.156, 61.89, 66.29, 54.28, 54.08, 36.95, 35.41, 60.76],
      hv: [175.91, 380.31, 188.40, 471.10, 165.77, 203.06, 249.64, 207.29, 168.79, 206.28, 189.51, 257.19, 104.97, 306.13, 207.66, 149.12, 178.84, 479.27, 154.03, 284.37, 234.71, 213.51, 192.86, 495.89, 292.75, 129.14, 329.37, 208.02, 157.03, 299.29, 308.27, 326.39, 254.03, 145.16, 275.25, 466.59, 604.16, 633.23, 580.91, 375.86, 196.48, 168.97, 448.27]
    }
  };

  // ---------- tiny SVG plotting kit ----------
  function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  function niceTicks(min, max, count = 6) {
    const span = max - min; if (span <= 0) return [min];
    const step0 = span / count, mag = Math.pow(10, Math.floor(Math.log10(step0)));
    const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => span / s <= count) || 10 * mag;
    const out = []; for (let v = Math.ceil(min / step - 1e-9) * step; v <= max + 1e-9; v += step) out.push(+v.toFixed(10));
    return out;
  }
  function Plot(host, o) {
    const W = o.w || 640, H = o.h || 300, m = Object.assign({ t: 14, r: 16, b: 46, l: 56 }, o.m || {});
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'plot', role: 'img', 'aria-label': o.title || 'chart' });
    host.appendChild(svg);
    const P = { svg, W, H, m, x: o.x, y: o.y };
    P.sx = v => m.l + (v - P.x[0]) / (P.x[1] - P.x[0]) * (W - m.l - m.r);
    P.sy = v => H - m.b - (v - P.y[0]) / (P.y[1] - P.y[0]) * (H - m.t - m.b);
    P.ix = px => P.x[0] + (px - m.l) / (W - m.l - m.r) * (P.x[1] - P.x[0]);
    P.axes = function (xt, yt, fmtX = v => v, fmtY = v => v) {
      const g = el('g', { class: 'axes' }, svg);
      (yt || niceTicks(P.y[0], P.y[1], 5)).forEach(v => { el('line', { x1: m.l, x2: W - m.r, y1: P.sy(v), y2: P.sy(v), class: 'grid' }, g); const t = el('text', { x: m.l - 8, y: P.sy(v) + 4, class: 'tick', 'text-anchor': 'end' }, g); t.textContent = fmtY(v); });
      (xt || niceTicks(P.x[0], P.x[1], 7)).forEach(v => { const t = el('text', { x: P.sx(v), y: H - m.b + 18, class: 'tick', 'text-anchor': 'middle' }, g); t.textContent = fmtX(v); });
      el('line', { x1: m.l, x2: W - m.r, y1: H - m.b, y2: H - m.b, class: 'axis' }, g);
      if (o.xLabel) { const t = el('text', { x: (m.l + W - m.r) / 2, y: H - 8, class: 'axlabel', 'text-anchor': 'middle' }, g); t.textContent = o.xLabel; }
      if (o.yLabel) { const t = el('text', { x: 14, y: (m.t + H - m.b) / 2, class: 'axlabel', 'text-anchor': 'middle', transform: `rotate(-90 14 ${(m.t + H - m.b) / 2})` }, g); t.textContent = o.yLabel; }
      return P;
    };
    P.line = function (pts, cls = 's1', extra = {}) { if (!pts.length) return; const d = pts.filter(p => isFinite(p[1])).map((p, i) => (i ? 'L' : 'M') + P.sx(p[0]).toFixed(2) + ',' + P.sy(Math.max(P.y[0] - (P.y[1] - P.y[0]), Math.min(P.y[1] * 3, p[1]))).toFixed(2)).join(''); return el('path', Object.assign({ d, class: 'ln ' + cls }, extra), svg); };
    P.area = function (pts, cls = 's1') { if (!pts.length) return; const base = P.sy(Math.max(0, P.y[0])); let d = `M${P.sx(pts[0][0])},${base}`; pts.forEach(p => d += `L${P.sx(p[0]).toFixed(2)},${P.sy(Math.min(p[1], P.y[1])).toFixed(2)}`); d += `L${P.sx(pts[pts.length - 1][0])},${base}Z`; return el('path', { d, class: 'ar ' + cls }, svg); };
    P.bar = function (x0, x1, y, cls = 's1', tip) {
      const xa = P.sx(x0) + 1, xb = P.sx(x1) - 1, ya = P.sy(Math.max(y, P.y[0])), yb = P.sy(P.y[0]);
      const w = Math.max(1, xb - xa), h = Math.max(0, yb - ya), r = Math.min(4, w / 2, h);
      const d = `M${xa},${yb}V${ya + r}Q${xa},${ya} ${xa + r},${ya}H${xb - r}Q${xb},${ya} ${xb},${ya + r}V${yb}Z`;
      const p = el('path', { d, class: 'bar ' + cls }, svg); if (tip) p.setAttribute('data-tip', tip); return p;
    };
    P.dot = function (x, y, cls = 's1', r = 4, tip) { const c = el('circle', { cx: P.sx(x), cy: P.sy(y), r, class: 'dot ' + cls }, svg); if (tip) c.setAttribute('data-tip', tip); return c; };
    P.vline = (x, cls = 'ref', y0 = P.y[0], y1 = P.y[1]) => el('line', { x1: P.sx(x), x2: P.sx(x), y1: P.sy(y0), y2: P.sy(y1), class: 'rl ' + cls }, svg);
    P.hline = (y, cls = 'ref') => el('line', { x1: m.l, x2: W - m.r, y1: P.sy(y), y2: P.sy(y), class: 'rl ' + cls }, svg);
    P.seg = (x0, y0, x1, y1, cls = 'ref') => el('line', { x1: P.sx(x0), y1: P.sy(y0), x2: P.sx(x1), y2: P.sy(y1), class: 'rl ' + cls }, svg);
    P.text = function (x, y, s, cls = 'lbl', anchor = 'start', dy = 0) { const t = el('text', { x: P.sx(x), y: P.sy(y) + dy, class: cls, 'text-anchor': anchor }, svg); t.textContent = s; return t; };
    // crosshair hover for line charts: fn(xVal) -> html string
    P.hover = function (fn) {
      const r = el('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: 'transparent' }, svg);
      const cl = el('line', { y1: m.t, y2: H - m.b, class: 'cross', style: 'display:none' }, svg);
      r.addEventListener('mousemove', ev => {
        const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const loc = pt.matrixTransform(svg.getScreenCTM().inverse());
        const xv = P.ix(loc.x); cl.setAttribute('x1', loc.x); cl.setAttribute('x2', loc.x); cl.style.display = '';
        Tip.show(ev, fn(xv));
      });
      r.addEventListener('mouseleave', () => { cl.style.display = 'none'; Tip.hide(); });
    };
    return P;
  }
  // shared tooltip for [data-tip] marks and crosshair
  const Tip = {
    node: null,
    ensure() { if (!this.node) { this.node = document.createElement('div'); this.node.className = 'viz-tip'; document.body.appendChild(this.node); } return this.node; },
    show(ev, html) { const n = this.ensure(); n.innerHTML = html; n.style.display = 'block'; const x = ev.clientX + 14, y = ev.clientY + 14; n.style.left = Math.min(x, window.innerWidth - n.offsetWidth - 8) + 'px'; n.style.top = Math.min(y, window.innerHeight - n.offsetHeight - 8) + 'px'; },
    hide() { if (this.node) this.node.style.display = 'none'; }
  };
  document.addEventListener('mouseover', ev => { const t = ev.target.closest && ev.target.closest('[data-tip]'); if (t) Tip.show(ev, t.getAttribute('data-tip')); });
  document.addEventListener('mousemove', ev => { const t = ev.target.closest && ev.target.closest('[data-tip]'); if (t) Tip.show(ev, t.getAttribute('data-tip')); });
  document.addEventListener('mouseout', ev => { const t = ev.target.closest && ev.target.closest('[data-tip]'); if (t) Tip.hide(); });

  // ---------- widget scaffolding ----------
  function frame(host, title, caption) {
    host.innerHTML = '';
    host.classList.add('viz-card');
    const h = document.createElement('div'); h.className = 'viz-title'; h.textContent = title; host.appendChild(h);
    const controls = document.createElement('div'); controls.className = 'viz-controls'; host.appendChild(controls);
    const stage = document.createElement('div'); stage.className = 'viz-stage'; host.appendChild(stage);
    const readout = document.createElement('div'); readout.className = 'viz-readout'; host.appendChild(readout);
    if (caption) { const c = document.createElement('div'); c.className = 'viz-caption'; c.innerHTML = caption; host.appendChild(c); }
    return { controls, stage, readout };
  }
  function slider(parent, label, min, max, step, value, onInput, fmt = v => v) {
    const w = document.createElement('label'); w.className = 'ctl';
    const span = document.createElement('span'); span.className = 'ctl-label';
    const input = document.createElement('input'); Object.assign(input, { type: 'range', min, max, step, value });
    const out = document.createElement('b'); out.textContent = fmt(+value);
    span.textContent = label + ' '; span.appendChild(out); w.appendChild(span); w.appendChild(input); parent.appendChild(w);
    input.addEventListener('input', () => { out.textContent = fmt(+input.value); onInput(+input.value); });
    return input;
  }
  function select(parent, label, options, value, onChange) {
    const w = document.createElement('label'); w.className = 'ctl';
    const span = document.createElement('span'); span.className = 'ctl-label'; span.textContent = label;
    const s = document.createElement('select'); options.forEach(([v, t]) => { const o = document.createElement('option'); o.value = v; o.textContent = t; s.appendChild(o); }); s.value = value;
    s.addEventListener('change', () => onChange(s.value)); w.appendChild(span); w.appendChild(s); parent.appendChild(w); return s;
  }
  function button(parent, label, onClick) { const b = document.createElement('button'); b.className = 'btn btn-sm'; b.type = 'button'; b.textContent = label; b.addEventListener('click', onClick); parent.appendChild(b); return b; }
  function numInput(parent, label, value, step, onInput) {
    const w = document.createElement('label'); w.className = 'ctl';
    const span = document.createElement('span'); span.className = 'ctl-label'; span.textContent = label;
    const i = document.createElement('input'); Object.assign(i, { type: 'number', value, step }); i.addEventListener('input', () => onInput(+i.value));
    w.appendChild(span); w.appendChild(i); parent.appendChild(w); return i;
  }
  function legend(parent, items) { const l = document.createElement('div'); l.className = 'viz-legend'; l.innerHTML = items.map(([cls, t]) => `<span><i class="sw ${cls}"></i>${t}</span>`).join(''); parent.appendChild(l); }
  const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);

  const VIZ = {};

  // 1. Normal distribution: density + shaded probability
  VIZ.normal = function (host) {
    const f = frame(host, 'Normal density N(μ, σ²): shaded area = P(a < X < b)', 'The total area under the curve is 1. Move a and b to see that probability is an <em>area</em>: for a continuous variable P(X = x) = 0. About 68% of the area lies within μ ± σ and about 95% within μ ± 1.96σ.');
    let mu = 0, sd = 1, a = -1, b = 1;
    const draw = () => {
      f.stage.innerHTML = '';
      const P = Plot(f.stage, { x: [-6, 6], y: [0, 0.82], xLabel: 'x', yLabel: 'density f(x)' }).axes();
      const lo = Math.min(a, b), hi = Math.max(a, b);
      P.area(range(lo, hi, 120).map(x => [x, S.normPdf(x, mu, sd)]), 's1');
      P.line(range(-6, 6, 300).map(x => [x, S.normPdf(x, mu, sd)]), 's1');
      P.line(range(-6, 6, 300).map(x => [x, S.normPdf(x)]), 'muted', { 'stroke-dasharray': '4 4' });
      P.vline(mu, 'ref');
      P.hover(x => `x = ${F(x, 2)}<br>f(x) = ${F(S.normPdf(x, mu, sd), 4)}<br>F(x) = P(X ≤ x) = ${F(S.normCdf(x, mu, sd), 4)}`);
      const p = S.normCdf(hi, mu, sd) - S.normCdf(lo, mu, sd);
      f.readout.innerHTML = `P(${F(lo, 2)} &lt; X &lt; ${F(hi, 2)}) = <b>${F(p, 4)}</b> &nbsp;·&nbsp; z-scores: z<sub>a</sub> = ${F((lo - mu) / sd, 2)}, z<sub>b</sub> = ${F((hi - mu) / sd, 2)} &nbsp;·&nbsp; dashed curve = standard normal N(0,1)`;
    };
    slider(f.controls, 'μ =', -3, 3, 0.1, mu, v => { mu = v; draw(); });
    slider(f.controls, 'σ =', 0.5, 3, 0.1, sd, v => { sd = v; draw(); });
    slider(f.controls, 'a =', -6, 6, 0.05, a, v => { a = v; draw(); });
    slider(f.controls, 'b =', -6, 6, 0.05, b, v => { b = v; draw(); });
    draw();
  };

  // 2. Discrete PMF & CDF (lecture 3, Exp1 defect rates)
  VIZ.pmf = function (host) {
    const f = frame(host, 'Defects per product: PMF and CDF of X (Person A) and Y (Person B)', 'Data from Lecture 3 (Exp1). Expected value = probability-weighted average: E(X) = 0·0.3+1·0.3+2·0.2+3·0.2 = 1.3; E(Y) = 0·0.2+1·0.5+2·0.3+3·0 = 1.1. The CDF F(x) = P(X ≤ x) is a step function for a discrete variable.');
    const X = [0.3, 0.3, 0.2, 0.2], Y = [0.2, 0.5, 0.3, 0.0];
    let mode = 'pmf';
    const draw = () => {
      f.stage.innerHTML = '';
      if (mode === 'pmf') {
        const P = Plot(f.stage, { x: [-0.6, 3.6], y: [0, 0.6], xLabel: 'number of defects', yLabel: 'probability' }).axes([0, 1, 2, 3]);
        X.forEach((p, k) => P.bar(k - 0.36, k, p, 's1', `X = ${k}: P = ${p}`));
        Y.forEach((p, k) => P.bar(k, k + 0.36, p, 's2', `Y = ${k}: P = ${p}`));
        P.vline(1.3, 's1d', 0, 0.58); P.text(1.3, 0.585, 'E(X)=1.3', 'lbl', 'middle');
        P.vline(1.1, 's2d', 0, 0.52); P.text(1.1, 0.53, 'E(Y)=1.1', 'lbl', 'end');
      } else {
        const P = Plot(f.stage, { x: [-0.6, 3.6], y: [0, 1.08], xLabel: 'x', yLabel: 'F(x) = P(· ≤ x)' }).axes([0, 1, 2, 3]);
        const step = (arr, cls) => { let c = 0; arr.forEach((p, k) => { c += p; P.seg(k, c, k + 1 > 3.6 ? 3.6 : k + 1, c, cls + ' thick'); P.dot(k, c, cls, 4, `F(${k}) = ${c.toFixed(2)}`); }); };
        step(X, 's1'); step(Y, 's2');
      }
    };
    select(f.controls, 'Show', [['pmf', 'Probability mass function'], ['cdf', 'Cumulative distribution function']], mode, v => { mode = v; draw(); });
    legend(f.controls, [['s1', 'X (Person A)'], ['s2', 'Y (Person B)']]);
    draw();
  };

  // 3. Continuous pdf f(x)=2x (lecture 3, Exp2)
  VIZ.pdf2x = function (host) {
    const f = frame(host, 'Density f(x) = 2x on (0, 1): area up to c is F(c) = c²', 'Lecture 3, Exp2. E(X) = ∫₀¹ x·2x dx = 2/3 ≈ 0.667. The density can exceed 1 (here f(1) = 2) because only areas are probabilities.');
    let c = 0.5;
    const draw = () => {
      f.stage.innerHTML = '';
      const P = Plot(f.stage, { x: [-0.1, 1.2], y: [0, 2.2], xLabel: 'x', yLabel: 'f(x)' }).axes();
      P.area(range(0, c, 50).map(x => [x, 2 * x]), 's1');
      P.line([[-0.1, 0], [0, 0], [0, 0], [1, 2], [1, 0], [1.2, 0]], 's1');
      P.vline(2 / 3, 'ref', 0, 2.1); P.text(2 / 3, 2.12, 'E(X) = 2/3', 'lbl', 'middle');
      f.readout.innerHTML = `P(X ≤ ${F(c, 2)}) = ${F(c, 2)}² = <b>${F(c * c, 4)}</b>`;
    };
    slider(f.controls, 'c =', 0, 1, 0.01, c, v => { c = v; draw(); });
    draw();
  };

  // 4. Correlation scatter
  VIZ.correlation = function (host) {
    const f = frame(host, 'Scatter of 200 simulated (X, Y) pairs with population correlation ρ', 'Simulated data. ρ measures the strength and direction of a <em>linear</em> relationship only. Choose “Y = X² (nonlinear)”: Y depends completely on X, yet the correlation is ≈ 0, so uncorrelated does not imply independent.');
    let rho = 0.6, kind = 'lin';
    const draw = () => {
      f.stage.innerHTML = '';
      const R = S.rng(7), xs = [], ys = [];
      for (let i = 0; i < 200; i++) { const z1 = R.n(), z2 = R.n(); xs.push(z1); ys.push(kind === 'lin' ? rho * z1 + Math.sqrt(1 - rho * rho) * z2 : z1 * z1 - 1 + 0.15 * z2); }
      const P = Plot(f.stage, { x: [-3.5, 3.5], y: [-3.5, kind === 'lin' ? 3.5 : 8], xLabel: 'X', yLabel: 'Y' }).axes();
      xs.forEach((x, i) => P.dot(x, ys[i], 's1', 3));
      const o = S.ols(xs, ys); P.line([[-3.5, o.b0 - 3.5 * o.b1], [3.5, o.b0 + 3.5 * o.b1]], 's2');
      f.readout.innerHTML = `sample correlation r = <b>${F(o.r, 3)}</b> &nbsp;·&nbsp; fitted line slope = ${F(o.b1, 3)} (orange)`;
    };
    const sl = slider(f.controls, 'ρ =', -1, 1, 0.05, rho, v => { rho = Math.max(-0.999, Math.min(0.999, v)); draw(); });
    select(f.controls, 'Relationship', [['lin', 'Linear: Y = ρX + noise'], ['sq', 'Y = X² (nonlinear)']], kind, v => { kind = v; sl.disabled = v !== 'lin'; draw(); });
    draw();
  };

  // 5. Law of large numbers
  VIZ.lln = function (host) {
    const f = frame(host, 'Running sample mean of fair-die rolls (μ = 3.5)', 'Simulated. As n grows, X̄ settles near μ = 3.5: convergence in probability (consistency). Requires i.i.d. draws with finite variance.');
    let seed = 1, N = 1000;
    const draw = () => {
      f.stage.innerHTML = '';
      const R = S.rng(seed); let s = 0; const pts = [];
      for (let i = 1; i <= N; i++) { s += 1 + Math.floor(R.u() * 6); pts.push([i, s / i]); }
      const P = Plot(f.stage, { x: [1, N], y: [1, 6], xLabel: 'number of rolls n', yLabel: 'sample mean X̄ₙ' }).axes();
      P.hline(3.5, 'ref'); P.line(pts, 's1');
      P.hover(x => { const i = Math.max(1, Math.min(N, Math.round(x))); return `n = ${i}<br>X̄ = ${F(pts[i - 1][1], 3)}`; });
      f.readout.innerHTML = `after n = ${N}: X̄ = <b>${F(pts[N - 1][1], 3)}</b> (|X̄ − 3.5| = ${F(Math.abs(pts[N - 1][1] - 3.5), 3)})`;
    };
    slider(f.controls, 'n =', 50, 5000, 50, N, v => { N = v; draw(); });
    button(f.controls, 'Roll again', () => { seed++; draw(); });
    draw();
  };

  // 6. Central limit theorem
  VIZ.clt = function (host) {
    const f = frame(host, 'Sampling distribution of the standardized sample mean (2,000 simulated samples)', 'Simulated. Each bar height is the share of the 2,000 samples whose standardized mean (X̄ − μ)/(σ/√n) falls in that bin, scaled as a density. The curve is N(0,1). Even for skewed populations, the histogram approaches the normal curve as n grows (CLT). Compare Lecture 4, slide 15.');
    let pop = 'exp', n = 5, seed = 3;
    const pops = { die: { mu: 3.5, sd: Math.sqrt(35 / 12), draw: R => 1 + Math.floor(R.u() * 6), name: 'fair die (discrete uniform)' }, unif: { mu: 0.5, sd: Math.sqrt(1 / 12), draw: R => R.u(), name: 'uniform(0,1)' }, exp: { mu: 1, sd: 1, draw: R => R.exp(1), name: 'exponential (right-skewed)' }, bern: { mu: 0.1, sd: Math.sqrt(0.09), draw: R => (R.u() < 0.1 ? 1 : 0), name: 'Bernoulli(p = 0.1)' } };
    const draw = () => {
      f.stage.innerHTML = '';
      const p = pops[pop], R = S.rng(seed * 101 + n), reps = 2000, z = [];
      for (let r = 0; r < reps; r++) { let s = 0; for (let i = 0; i < n; i++) s += p.draw(R); z.push((s / n - p.mu) / (p.sd / Math.sqrt(n))); }
      const bw = 0.25, bins = {}; z.forEach(v => { const k = Math.floor(v / bw); bins[k] = (bins[k] || 0) + 1; });
      const P = Plot(f.stage, { x: [-4, 4], y: [0, 0.7], xLabel: 'standardized sample mean', yLabel: 'density' }).axes();
      Object.keys(bins).forEach(k => { const x0 = k * bw; if (x0 < -4 || x0 >= 4) return; const d = bins[k] / reps / bw; P.bar(x0, x0 + bw, Math.min(d, 0.7), 's1', `[${F(x0, 2)}, ${F(x0 + bw, 2)}): ${bins[k]} samples`); });
      P.line(range(-4, 4, 200).map(x => [x, S.normPdf(x)]), 's2');
      const within = z.filter(v => Math.abs(v) <= 1.96).length / reps;
      f.readout.innerHTML = `population: ${p.name}, n = ${n} &nbsp;·&nbsp; share of samples with |z| ≤ 1.96: <b>${F(within * 100, 1)}%</b> (normal theory: 95.0%)`;
    };
    select(f.controls, 'Population', [['die', 'Fair die'], ['unif', 'Uniform(0,1)'], ['exp', 'Exponential (skewed)'], ['bern', 'Bernoulli p = 0.1']], pop, v => { pop = v; draw(); });
    slider(f.controls, 'n =', 1, 100, 1, n, v => { n = v; draw(); });
    button(f.controls, 'New samples', () => { seed++; draw(); });
    legend(f.controls, [['s1', 'simulated sample means'], ['s2', 'N(0,1) density']]);
    draw();
  };

  // 7. OLS fit (cookies data)
  VIZ.ols = function (host) {
    const d = DATA.cookies, o = S.ols(d.x, d.y);
    const f = frame(host, 'Fitting a line by least squares: cookies eaten vs level of happiness', 'Data points read from the scatterplot in Lecture 5 (slides 3–6). Vertical segments are residuals ûᵢ = yᵢ − ŷᵢ. Try to make SSR as small as you can with the sliders, then press “Snap to OLS”: no other line has a smaller SSR.');
    let b0 = 1.5, b1 = 0.05;
    let s0, s1;
    const draw = () => {
      f.stage.innerHTML = '';
      const P = Plot(f.stage, { x: [0, 11], y: [-0.5, 4], xLabel: 'cookies eaten (x)', yLabel: 'level of happiness (y)' }).axes();
      let ssr = 0;
      d.x.forEach((x, i) => { const yh = b0 + b1 * x, e = d.y[i] - yh; ssr += e * e; P.seg(x, d.y[i], x, yh, 'resid'); });
      P.line([[0, b0], [11, b0 + 11 * b1]], 's2');
      P.line([[0, o.b0], [11, o.b0 + 11 * o.b1]], 'muted', { 'stroke-dasharray': '4 4' });
      d.x.forEach((x, i) => P.dot(x, d.y[i], 's1', 5, `x = ${x}, y = ${d.y[i]}<br>ŷ = ${F(b0 + b1 * x, 3)}, û = ${F(d.y[i] - b0 - b1 * x, 3)}`));
      f.readout.innerHTML = `your line: ŷ = ${F(b0, 3)} + ${F(b1, 3)}x &nbsp;→&nbsp; SSR = <b>${F(ssr, 3)}</b> &nbsp;·&nbsp; OLS (dashed): ŷ = ${F(o.b0, 3)} + ${F(o.b1, 4)}x, SSR = ${F(o.SSR, 3)}, R² = ${F(o.R2, 3)}`;
    };
    s0 = slider(f.controls, 'intercept b₀ =', -1, 3, 0.01, b0, v => { b0 = v; draw(); });
    s1 = slider(f.controls, 'slope b₁ =', -0.3, 0.6, 0.001, b1, v => { b1 = v; draw(); });
    button(f.controls, 'Snap to OLS', () => { b0 = o.b0; b1 = o.b1; s0.value = b0; s1.value = b1; s0.dispatchEvent(new Event('input')); s1.dispatchEvent(new Event('input')); });
    draw();
  };

  // 8. SST = SSE + SSR
  VIZ.ssdecomp = function (host) {
    const d = DATA.cookies, o = S.ols(d.x, d.y);
    const f = frame(host, 'Sum-of-squares decomposition for the cookies regression', 'Each observation splits as yᵢ − ȳ = (ŷᵢ − ȳ) + ûᵢ. Squaring and summing gives SST = SSE + SSR (the cross term is zero for OLS with an intercept). R² = SSE/SST = 1 − SSR/SST.');
    const P = Plot(f.stage, { x: [0, 3], y: [0, Math.ceil(o.SST) + 0.5], xLabel: '', yLabel: 'sum of squares', h: 260 }).axes([], null);
    P.bar(0.2, 0.9, o.SST, 's1', `SST = Σ(yᵢ − ȳ)² = ${F(o.SST, 3)}`); P.text(0.55, o.SST, 'SST ' + F(o.SST, 2), 'lbl', 'middle', -6);
    P.bar(1.15, 1.85, o.SSE, 's3', `SSE (explained) = ${F(o.SSE, 3)}`); P.text(1.5, o.SSE, 'SSE ' + F(o.SSE, 2), 'lbl', 'middle', -6);
    P.bar(2.1, 2.8, o.SSR, 's2', `SSR (residual) = ${F(o.SSR, 3)}`); P.text(2.45, o.SSR, 'SSR ' + F(o.SSR, 2), 'lbl', 'middle', -6);
    f.readout.innerHTML = `SST = ${F(o.SST, 3)} = SSE ${F(o.SSE, 3)} + SSR ${F(o.SSR, 3)} &nbsp;·&nbsp; R² = ${F(o.SSE, 3)}/${F(o.SST, 3)} = <b>${F(o.R2, 4)}</b> = r²(y, ŷ) = ${F(o.r * o.r, 4)}`;
  };

  // 9. Sampling distribution of beta1-hat (unbiasedness, sd vs se)
  VIZ.betadist = function (host) {
    const f = frame(host, 'Sampling distribution of β̂₁ across 1,000 simulated samples (true β₁ = 2)', 'Simulated from y = 1 + 2x + u with u ~ N(0, σ²), x ~ N(0,1). The histogram is centered at the true value (unbiasedness). Its spread is sd(β̂₁) = σ/√SSTₓ; in one sample we estimate it by se(β̂₁) = σ̂/√SSTₓ. Bigger n or smaller σ → tighter distribution.');
    let n = 30, sig = 2;
    const draw = () => {
      f.stage.innerHTML = '';
      const R = S.rng(11 + n * 7 + sig * 13), est = []; let lastSe = 0;
      for (let r = 0; r < 1000; r++) { const x = [], y = []; for (let i = 0; i < n; i++) { const xi = R.n(); x.push(xi); y.push(1 + 2 * xi + sig * R.n()); } const o = S.ols(x, y); est.push(o.b1); lastSe = o.se1; }
      const m = S.mean(est), sd = Math.sqrt(S.ss(est) / (est.length - 1));
      const bw = 0.1, bins = {}; est.forEach(v => { const k = Math.floor(v / bw); bins[k] = (bins[k] || 0) + 1; });
      const P = Plot(f.stage, { x: [0, 4], y: [0, 4.2], xLabel: 'estimate β̂₁', yLabel: 'density' }).axes();
      Object.keys(bins).forEach(k => { const x0 = k * bw; if (x0 < 0 || x0 >= 4) return; P.bar(x0, x0 + bw, Math.min(bins[k] / 1000 / bw, 4.2), 's1', `[${F(x0, 1)}, ${F(x0 + bw, 1)}): ${bins[k]} samples`); });
      P.vline(2, 'ref'); P.text(2, 4.05, 'true β₁ = 2', 'lbl', 'middle');
      const theo = sig / Math.sqrt(n - 1);
      f.readout.innerHTML = `mean of the 1,000 estimates = <b>${F(m, 3)}</b> (≈ 2 → unbiased) &nbsp;·&nbsp; sd across samples = <b>${F(sd, 3)}</b> (theory ≈ σ/√(n−1) = ${F(theo, 3)}) &nbsp;·&nbsp; se from the last single sample = ${F(lastSe, 3)}`;
    };
    slider(f.controls, 'n =', 10, 200, 5, n, v => { n = v; draw(); });
    slider(f.controls, 'σ =', 0.5, 5, 0.5, sig, v => { sig = v; draw(); });
    draw();
  };

  // 10. Omitted variable bias
  VIZ.ovb = function (host) {
    const f = frame(host, 'Omitted variable bias: short regression y on x₁ vs long regression y on x₁, x₂', 'Simulated (n = 2,000) from y = 1 + 1·x₁ + β₂x₂ + u. When x₂ is omitted, E(β̃₁) = β₁ + β₂·δ̃₁, where δ̃₁ is the slope from regressing x₂ on x₁. Bias is zero if β₂ = 0 or Corr(x₁, x₂) = 0 (Lecture 6, slides 26–28).');
    let b2 = 1, rho = 0.5;
    const draw = () => {
      f.stage.innerHTML = '';
      const R = S.rng(5), x1 = [], x2 = [], y = [];
      for (let i = 0; i < 2000; i++) { const a = R.n(), b = R.n(); const v1 = a, v2 = rho * a + Math.sqrt(1 - rho * rho) * b; x1.push(v1); x2.push(v2); y.push(1 + v1 + b2 * v2 + R.n()); }
      const sh = S.ols(x1, y), lo = S.ols2(x1, x2, y), dl = S.ols(x1, x2).b1;
      const P = Plot(f.stage, { x: [-3.5, 3.5], y: [-8, 10], xLabel: 'x₁', yLabel: 'y' }).axes();
      for (let i = 0; i < 300; i++) P.dot(x1[i], y[i], 'muted', 2.2);
      P.line([[-3.5, sh.b0 - 3.5 * sh.b1], [3.5, sh.b0 + 3.5 * sh.b1]], 's2');
      P.line([[-3.5, 1 - 3.5], [3.5, 1 + 3.5]], 's1');
      const sign = Math.abs(b2 * rho) < 1e-9 ? 'no bias' : (b2 * rho > 0 ? 'positive (upward) bias' : 'negative (downward) bias');
      f.readout.innerHTML = `true β₁ = 1 &nbsp;·&nbsp; long regression β̂₁ = ${F(lo.b1, 3)} &nbsp;·&nbsp; short regression β̃₁ = <b>${F(sh.b1, 3)}</b> &nbsp;·&nbsp; β₂·δ̃₁ = ${F(b2, 2)}×${F(dl, 3)} = ${F(b2 * dl, 3)} → <b>${sign}</b>`;
    };
    slider(f.controls, 'β₂ =', -2, 2, 0.1, b2, v => { b2 = v; draw(); });
    slider(f.controls, 'Corr(x₁, x₂) =', -0.9, 0.9, 0.05, rho, v => { rho = v; draw(); });
    legend(f.controls, [['s1', 'true effect of x₁ (slope 1)'], ['s2', 'short regression (x₂ omitted)']]);
    draw();
  };

  // 11. Multicollinearity / VIF
  VIZ.vif = function (host) {
    const f = frame(host, 'Variance inflation factor VIF = 1/(1 − R²ⱼ)', 'Var(β̂ⱼ) = σ² / [SSTⱼ(1 − R²ⱼ)] = (σ²/SSTⱼ)·VIF. As x<sub>j</sub> becomes better explained by the other regressors (R²ⱼ → 1) the variance explodes. Rule of thumb from Lecture 9: VIF &gt; 5 signals high multicollinearity (Stata: <code>estat vif</code>).');
    let r2 = 0.5;
    const draw = () => {
      f.stage.innerHTML = '';
      const P = Plot(f.stage, { x: [0, 1], y: [0, 25], xLabel: 'R²ⱼ (from regressing xⱼ on the other x’s)', yLabel: 'VIF' }).axes();
      P.line(range(0, 0.96, 200).map(r => [r, 1 / (1 - r)]), 's1');
      P.hline(5, 'warn'); P.text(0.02, 5, 'VIF = 5', 'lbl', 'start', -6);
      const v = 1 / (1 - r2); P.dot(r2, Math.min(v, 25), 's2', 6);
      P.hover(x => `R²ⱼ = ${F(x, 2)}<br>VIF = ${F(1 / (1 - x), 2)}`);
      f.readout.innerHTML = `R²ⱼ = ${F(r2, 2)} → VIF = <b>${F(v, 2)}</b>: the variance of β̂ⱼ is ${F(v, 2)}× what it would be if xⱼ were uncorrelated with the other regressors; the standard error is ${F(Math.sqrt(v), 2)}× larger.`;
    };
    slider(f.controls, 'R²ⱼ =', 0, 0.98, 0.01, r2, v => { r2 = v; draw(); });
    draw();
  };

  // 12. Log approximation
  VIZ.logapprox = function (host) {
    const f = frame(host, 'How good is 100·Δln(x) ≈ %Δx?', 'From Lecture 7/8 (“Interpretation of Log Models”). Starting at x₀ = 100, move x₁. The approximation is excellent for small changes and deteriorates for large ones. For a log-level model ln(y) = β₀ + β₁x, the exact % change in y for Δx = 1 is 100·(e^{β₁} − 1).');
    let x1 = 110, b = 0.094;
    const draw = () => {
      f.stage.innerHTML = '';
      const P = Plot(f.stage, { x: [-50, 100], y: [-80, 110], xLabel: 'true % change in x', yLabel: 'percent' }).axes();
      P.line(range(-50, 100, 150).map(p => [p, p]), 'muted', { 'stroke-dasharray': '4 4' });
      P.line(range(-50, 100, 150).map(p => [p, 100 * Math.log(1 + p / 100)]), 's1');
      const pc = x1 - 100; P.dot(pc, 100 * Math.log(x1 / 100), 's2', 6);
      P.hover(p => `%Δx = ${F(p, 1)}%<br>100·Δln x = ${F(100 * Math.log(1 + p / 100), 2)}`);
      f.readout.innerHTML = `x: 100 → ${x1}: %Δx = <b>${F(pc, 1)}%</b>, 100·Δln x = <b>${F(100 * Math.log(x1 / 100), 2)}</b> &nbsp;·&nbsp; semi-elasticity β̂₁ = ${F(b, 3)}: approx ${F(100 * b, 1)}%, exact ${F(100 * (Math.exp(b) - 1), 2)}%`;
    };
    slider(f.controls, 'x₁ =', 50, 200, 1, x1, v => { x1 = v; draw(); });
    slider(f.controls, 'β̂₁ (log-level) =', -0.5, 0.5, 0.001, b, v => { b = v; draw(); });
    legend(f.controls, [['s1', '100·Δln(x)'], ['muted', 'exact % change (45° line)']]);
    draw();
  };

  // 13. Quadratic wage-experience
  VIZ.quadratic = function (host) {
    const f = frame(host, 'Quadratic model: predicted wage = β₀ + β₁·exper + β₂·exper²', 'Default values are the slide estimates (Lecture 7/8, slides 24–25): wage = 3.73 + 0.298·exper − 0.0061·exper². Marginal effect Δwage/Δexper ≈ β₁ + 2β₂·exper; turning point x* = −β₁/(2β₂) = 0.298/(2×0.0061) ≈ 24.4 years.');
    let b1 = 0.298, b2 = -0.0061;
    const draw = () => {
      f.stage.innerHTML = '';
      const P = Plot(f.stage, { x: [0, 50], y: [0, 12], xLabel: 'experience (years)', yLabel: 'predicted wage' }).axes();
      P.line(range(0, 50, 200).map(x => [x, 3.73 + b1 * x + b2 * x * x]), 's1');
      let tp = null;
      if (b2 !== 0) { tp = -b1 / (2 * b2); if (tp > 0 && tp < 50) { P.vline(tp, 'ref', 0, 3.73 + b1 * tp + b2 * tp * tp); P.dot(tp, 3.73 + b1 * tp + b2 * tp * tp, 's2', 6); P.text(tp, 3.73 + b1 * tp + b2 * tp * tp, `x* = ${F(tp, 1)}`, 'lbl', 'middle', -10); } }
      P.hover(x => `exper = ${F(x, 1)}<br>wage = ${F(3.73 + b1 * x + b2 * x * x, 3)}<br>marginal effect = ${F(b1 + 2 * b2 * x, 4)}`);
      f.readout.innerHTML = `Marginal effect β₁ + 2β₂x at x = 1: <b>${F(b1 + 2 * b2 * 1, 4)}</b>; at x = 2: <b>${F(b1 + 2 * b2 * 2, 4)}</b> &nbsp;·&nbsp; turning point = <b>${tp === null ? 'none' : F(tp, 2)}</b> ${b2 < 0 ? '(a maximum)' : b2 > 0 ? '(a minimum)' : ''}`;
    };
    slider(f.controls, 'β₁ =', -0.2, 0.6, 0.001, b1, v => { b1 = v; draw(); });
    slider(f.controls, 'β₂ =', -0.02, 0.01, 0.0001, b2, v => { b2 = v; draw(); }, v => v.toFixed(4));
    draw();
  };

  // 14. Interaction terms
  VIZ.interaction = function (host) {
    const f = frame(host, 'Interaction model: cost = β₀ + β₁BMI + β₂Age + β₃Age×BMI (illustrative coefficients)', 'The slides (Lecture 7/8, slides 29–31) give this model without numbers, so the coefficients here are illustrative. The effect of BMI is ∂cost/∂BMI = β₁ + β₃·Age: the lines get steeper with age when β₃ &gt; 0.');
    let b1 = 50, b3 = 4;
    const draw = () => {
      f.stage.innerHTML = '';
      const P = Plot(f.stage, { x: [18, 40], y: [0, 9000], xLabel: 'BMI', yLabel: 'annual health cost' }).axes();
      const ages = [[25, 's1'], [45, 's2'], [65, 's3']];
      ages.forEach(([age, cls]) => { const c = bmi => 500 + b1 * bmi + 20 * age + b3 * age * bmi; P.line([[18, c(18)], [40, c(40)]], cls); P.text(40, c(40), `Age ${age}`, 'lbl', 'end', -6); });
      f.readout.innerHTML = ages.map(([a]) => `effect of +1 BMI at age ${a}: β₁ + β₃·${a} = <b>${F(b1 + b3 * a, 1)}</b>`).join(' &nbsp;·&nbsp; ');
    };
    slider(f.controls, 'β₁ =', -50, 150, 1, b1, v => { b1 = v; draw(); });
    slider(f.controls, 'β₃ =', -3, 8, 0.1, b3, v => { b3 = v; draw(); });
    legend(f.controls, [['s1', 'Age 25'], ['s2', 'Age 45'], ['s3', 'Age 65']]);
    draw();
  };

  // 15. Dummy variable lines (Assignment Q4)
  VIZ.dummy = function (host) {
    const f = frame(host, 'Dummy and interaction: predicted log(earnings) vs education by gender', 'Coefficients from the Assignment Q4 table (exper held at 10 years): log(earnings) = 6.5 + 0.080·educ + 0.025·exper − 0.220·female − 0.015·educ×female. The female dummy shifts the intercept; the interaction changes the slope.');
    let d0 = -0.22, d1 = -0.015;
    const draw = () => {
      f.stage.innerHTML = '';
      const P = Plot(f.stage, { x: [0, 20], y: [6.2, 8.6], xLabel: 'years of education', yLabel: 'predicted log(earnings)' }).axes();
      const m = e => 6.5 + 0.08 * e + 0.025 * 10, w = e => m(e) + d0 + d1 * e;
      P.line([[0, m(0)], [20, m(20)]], 's1'); P.text(20, m(20), 'male', 'lbl', 'end', -8);
      P.line([[0, w(0)], [20, w(20)]], 's2'); P.text(20, w(20), 'female', 'lbl', 'end', 16);
      P.hover(e => `educ = ${F(e, 1)}<br>male: ${F(m(e), 3)}<br>female: ${F(w(e), 3)}<br>gap: ${F(w(e) - m(e), 3)} log points`);
      f.readout.innerHTML = `return to educ: male <b>${F(0.08, 3)}</b> (≈ ${F(8, 1)}%), female <b>${F(0.08 + d1, 3)}</b> (≈ ${F(100 * (0.08 + d1), 1)}%) &nbsp;·&nbsp; gap at educ = 0: ${F(d0, 3)}; at educ = 12: ${F(d0 + 12 * d1, 3)}`;
    };
    slider(f.controls, 'female (δ₀) =', -0.5, 0.2, 0.005, d0, v => { d0 = v; draw(); });
    slider(f.controls, 'educ×female (δ₁) =', -0.05, 0.05, 0.001, d1, v => { d1 = v; draw(); });
    legend(f.controls, [['s1', 'male (female = 0)'], ['s2', 'female (female = 1)']]);
    draw();
  };

  // 16. t distribution & test
  VIZ.ttest = function (host) {
    const f = frame(host, 't distribution with n − k − 1 df: rejection region and p-value', 'Shaded orange = rejection region at level α. The dashed curve is N(0,1): with ≥ 30 df the t is already close to normal. Enter your t statistic to get its p-value.');
    let df = 10, alpha = 0.05, sides = 'two', tstat = 2.0;
    const draw = () => {
      f.stage.innerHTML = '';
      const P = Plot(f.stage, { x: [-5, 5], y: [0, 0.45], xLabel: 't', yLabel: 'density' }).axes();
      const c = sides === 'two' ? S.tInv(1 - alpha / 2, df) : S.tInv(1 - alpha, df);
      if (sides === 'two' || sides === 'left') P.area(range(-5, -c, 60).map(x => [x, S.tPdf(x, df)]), 's2');
      if (sides === 'two' || sides === 'right') P.area(range(c, 5, 60).map(x => [x, S.tPdf(x, df)]), 's2');
      P.line(range(-5, 5, 300).map(x => [x, S.tPdf(x, df)]), 's1');
      P.line(range(-5, 5, 300).map(x => [x, S.normPdf(x)]), 'muted', { 'stroke-dasharray': '4 4' });
      if (Math.abs(tstat) < 5) { P.vline(tstat, 'stat'); P.text(tstat, 0.42, 't = ' + F(tstat, 2), 'lbl', 'middle'); }
      const pv = sides === 'two' ? 2 * (1 - S.tCdf(Math.abs(tstat), df)) : sides === 'right' ? 1 - S.tCdf(tstat, df) : S.tCdf(tstat, df);
      const crit = sides === 'two' ? `|t| > ${F(c, 3)}` : sides === 'right' ? `t > ${F(c, 3)}` : `t < ${F(-c, 3)}`;
      const rej = pv < alpha;
      f.readout.innerHTML = `critical value: reject H₀ if <b>${crit}</b> &nbsp;·&nbsp; p-value = <b>${F(pv, 4)}</b> → ${rej ? '<span class="good">reject H₀</span>' : '<span class="bad">fail to reject H₀</span>'} at α = ${alpha}`;
    };
    slider(f.controls, 'df =', 1, 120, 1, df, v => { df = v; draw(); });
    select(f.controls, 'α', [['0.10', '10%'], ['0.05', '5%'], ['0.01', '1%']], '0.05', v => { alpha = +v; draw(); });
    select(f.controls, 'H₁', [['two', 'two-sided β ≠ a'], ['right', 'one-sided β > a'], ['left', 'one-sided β < a']], sides, v => { sides = v; draw(); });
    numInput(f.controls, 't statistic', tstat, 0.01, v => { tstat = v; draw(); });
    draw();
  };

  // 17. F distribution & test
  VIZ.ftest = function (host) {
    const f = frame(host, 'F distribution F(q, n − k − 1): critical value and p-value', 'Reject H₀ (the q restrictions hold) when F exceeds the critical value. R²-form calculator: F = [(R²ᵤᵣ − R²ᵣ)/q] / [(1 − R²ᵤᵣ)/(n − k − 1)]. Defaults reproduce the Lecture 9 test-score example (F = 8.01).');
    let q = 2, n = 420, k = 3, r2u = 0.4366, r2r = 0.4149, alpha = 0.05;
    const draw = () => {
      f.stage.innerHTML = '';
      const d2 = n - k - 1, Fst = ((r2u - r2r) / q) / ((1 - r2u) / d2), c = S.fInv(1 - alpha, q, d2);
      const xmax = Math.max(6, Math.min(12, Fst + 1));
      const ymax = Math.min(1.2, Math.max(...range(0.05, xmax, 100).map(x => S.fPdf(x, q, d2))) * 1.15);
      const P = Plot(f.stage, { x: [0, xmax], y: [0, ymax], xLabel: 'F', yLabel: 'density' }).axes();
      P.area(range(c, xmax, 80).map(x => [x, S.fPdf(x, q, d2)]), 's2');
      P.line(range(0.01, xmax, 300).map(x => [x, S.fPdf(x, q, d2)]), 's1');
      if (Fst < xmax) { P.vline(Fst, 'stat'); P.text(Fst, ymax * 0.93, 'F = ' + F(Fst, 2), 'lbl', 'middle'); }
      const pv = 1 - S.fCdf(Fst, q, d2);
      f.readout.innerHTML = `F = [(${r2u} − ${r2r})/${q}] / [(1 − ${r2u})/${d2}] = <b>${F(Fst, 3)}</b> &nbsp;·&nbsp; ${alpha * 100}% critical value F(${q}, ${d2}) = ${F(c, 3)} &nbsp;·&nbsp; p-value = <b>${F(pv, 5)}</b> → ${pv < alpha ? '<span class="good">reject H₀</span>' : '<span class="bad">fail to reject H₀</span>'}`;
    };
    numInput(f.controls, 'R² unrestricted', r2u, 0.001, v => { r2u = v; draw(); });
    numInput(f.controls, 'R² restricted', r2r, 0.001, v => { r2r = v; draw(); });
    numInput(f.controls, 'q (restrictions)', q, 1, v => { q = Math.max(1, Math.round(v)); draw(); });
    numInput(f.controls, 'n', n, 1, v => { n = Math.max(5, Math.round(v)); draw(); });
    numInput(f.controls, 'k (regressors, unrestricted)', k, 1, v => { k = Math.max(1, Math.round(v)); draw(); });
    select(f.controls, 'α', [['0.10', '10%'], ['0.05', '5%'], ['0.01', '1%']], '0.05', v => { alpha = +v; draw(); });
    draw();
  };

  // 18. chi-square family
  VIZ.chi2 = function (host) {
    const f = frame(host, 'Chi-squared density χ²ₘ: sum of m squared independent N(0,1) variables', 'Mean = m, variance = 2m. The chi-squared is the building block of the t (Z/√(W/m)) and F ((W/m)/(V/n)) distributions.');
    let m = 3;
    const draw = () => { f.stage.innerHTML = ''; const P = Plot(f.stage, { x: [0, 30], y: [0, 0.5], xLabel: 'w', yLabel: 'density' }).axes(); P.line(range(0.05, 30, 300).map(x => [x, S.chi2Pdf(x, m)]), 's1'); P.vline(m, 'ref'); P.hover(x => `w = ${F(x, 2)}<br>density = ${F(S.chi2Pdf(x, m), 4)}<br>P(W ≤ w) = ${F(S.chi2Cdf(x, m), 4)}`); f.readout.innerHTML = `m = ${m}: mean = ${m}, variance = ${2 * m}, 95th percentile = ${F(S.chi2Inv(0.95, m), 3)}`; };
    slider(f.controls, 'm =', 1, 20, 1, m, v => { m = v; draw(); });
    draw();
  };

  // 19. Confidence interval coverage
  VIZ.ci = function (host) {
    const f = frame(host, '95% confidence intervals for β₁ from 40 simulated samples (true β₁ = 2)', 'Simulated. Each horizontal segment is β̂₁ ± t₀.₀₂₅·se(β̂₁) from one sample. About 95% of such intervals contain the true value; the ones that miss are shown in orange. The interval is random, the parameter is fixed.');
    let seed = 1, n = 25;
    const draw = () => {
      f.stage.innerHTML = '';
      const R = S.rng(seed * 31 + n), P = Plot(f.stage, { x: [0, 4], y: [0, 41], xLabel: 'β₁', yLabel: 'sample #', h: 360 }).axes(null, [10, 20, 30, 40]);
      P.vline(2, 'ref'); let miss = 0; const c = S.tInv(0.975, n - 2);
      for (let s = 1; s <= 40; s++) { const x = [], y = []; for (let i = 0; i < n; i++) { const xi = R.n(); x.push(xi); y.push(1 + 2 * xi + 2 * R.n()); } const o = S.ols(x, y), lo = o.b1 - c * o.se1, hi = o.b1 + c * o.se1; const ok = lo <= 2 && hi >= 2; if (!ok) miss++; const line = P.seg(Math.max(0, lo), s, Math.min(4, hi), s, ok ? 's1 thick' : 's2 thick'); line.setAttribute('data-tip', `sample ${s}: [${F(lo, 3)}, ${F(hi, 3)}]`); P.dot(o.b1, s, ok ? 's1' : 's2', 3); }
      f.readout.innerHTML = `${40 - miss} of 40 intervals cover β₁ = 2 (<b>${F((40 - miss) / 40 * 100, 1)}%</b>); critical value t(${n - 2}) = ${F(c, 3)}`;
    };
    slider(f.controls, 'n =', 5, 200, 5, n, v => { n = v; draw(); });
    button(f.controls, 'Draw 40 new samples', () => { seed++; draw(); });
    draw();
  };

  // 20. Heteroskedasticity
  VIZ.hetero = function (host) {
    const f = frame(host, 'Homoskedastic vs heteroskedastic errors: saving = β₀ + β₁·income + u', 'Simulated (n = 150). With γ = 0, Var(u|inc) = σ² (constant): an even band. With γ &gt; 0, the spread fans out as income grows, as in the saving example of Lecture 10. OLS is still unbiased, but the usual standard errors are wrong; robust (White) SEs fix inference.');
    let g = 1;
    const draw = () => {
      f.stage.innerHTML = '';
      const R = S.rng(21), x = [], y = [];
      for (let i = 0; i < 150; i++) { const inc = 10 + 90 * R.u(); x.push(inc); y.push(2 + 0.15 * inc + 0.6 * Math.pow(inc / 10, g) * R.n()); }
      const o = S.ols(x, y);
      // robust se
      let num = 0; x.forEach((xi, i) => num += (xi - o.mx) ** 2 * o.res[i] ** 2); const rse = Math.sqrt(num) / o.sxx;
      const P = Plot(f.stage, { x: [0, 105], y: [-25, 50], xLabel: 'income', yLabel: 'saving' }).axes();
      x.forEach((xi, i) => P.dot(xi, y[i], 's1', 3));
      P.line([[0, o.b0], [105, o.b0 + 105 * o.b1]], 's2');
      f.readout.innerHTML = `γ = ${g} &nbsp;·&nbsp; β̂₁ = ${F(o.b1, 4)} (true 0.15) &nbsp;·&nbsp; usual se = <b>${F(o.se1, 4)}</b> &nbsp;·&nbsp; robust (White) se = <b>${F(rse, 4)}</b>`;
    };
    slider(f.controls, 'γ (heteroskedasticity) =', 0, 1.8, 0.1, g, v => { g = v; draw(); });
    draw();
  };

  // 21. WLS vs OLS efficiency
  VIZ.wls = function (host) {
    const f = frame(host, 'OLS vs WLS: sampling distributions of the slope (600 simulated samples)', 'Simulated from foodexp = 5 + 0.2·income + u with Var(u|income) = σ²·income (the Assignment Q5 set-up), n = 80. Both estimators are centered on 0.2 (unbiased), but WLS with weights 1/income is tighter: more efficient.');
    const draw = () => {
      f.stage.innerHTML = '';
      const R = S.rng(9), ols = [], wls = [];
      for (let r = 0; r < 600; r++) {
        const x = [], y = []; for (let i = 0; i < 80; i++) { const inc = 1 + 99 * R.u(); x.push(inc); y.push(5 + 0.2 * inc + 0.5 * Math.sqrt(inc) * R.n()); }
        ols.push(S.ols(x, y).b1);
        // WLS: regress y/sqrt(h) on 1/sqrt(h) and x/sqrt(h) with no intercept
        let a11 = 0, a12 = 0, a22 = 0, c1 = 0, c2 = 0; x.forEach((xi, i) => { const w = 1 / xi; a11 += w; a12 += w * xi; a22 += w * xi * xi; c1 += w * y[i]; c2 += w * xi * y[i]; });
        wls.push((a11 * c2 - a12 * c1) / (a11 * a22 - a12 * a12));
      }
      const P = Plot(f.stage, { x: [0.12, 0.28], y: [0, 60], xLabel: 'estimated slope', yLabel: 'density' }).axes();
      const hist = (arr, cls) => { const bw = 0.004, b = {}; arr.forEach(v => { const k = Math.round(v / bw); b[k] = (b[k] || 0) + 1; }); const pts = Object.keys(b).map(Number).sort((a, c) => a - c).map(k => [k * bw, b[k] / arr.length / bw]); P.line(pts, cls); };
      hist(ols, 's1'); hist(wls, 's2'); P.vline(0.2, 'ref');
      const sd = a => Math.sqrt(S.ss(a) / (a.length - 1));
      f.readout.innerHTML = `OLS: mean ${F(S.mean(ols), 4)}, sd <b>${F(sd(ols), 4)}</b> &nbsp;·&nbsp; WLS: mean ${F(S.mean(wls), 4)}, sd <b>${F(sd(wls), 4)}</b> &nbsp;·&nbsp; efficiency gain: Var(WLS)/Var(OLS) = ${F((sd(wls) / sd(ols)) ** 2, 3)}`;
    };
    legend(f.controls, [['s1', 'OLS'], ['s2', 'WLS (weights 1/income)']]);
    draw();
  };

  // 22. Lab: histogram & ogive (bus waiting times)
  VIZ.bus = function (host) {
    const f = frame(host, 'Bus waiting time (minutes), n = 50: histogram, frequency polygon and ogive', 'Data: Excel_Instruction sheet 1 (example). Classes are [0,5), [5,10), … — in Excel use bin upper limits 4.99, 9.99, … because FREQUENCY treats the upper limit as closed.');
    let mode = 'hist';
    const bins = [0, 5, 10, 15, 20, 25, 30, 35], cnt = bins.slice(0, -1).map(a => DATA.bus.filter(v => v >= a && v < a + 5).length);
    const draw = () => {
      f.stage.innerHTML = '';
      if (mode === 'ogive') {
        const P = Plot(f.stage, { x: [0, 35], y: [0, 1.05], xLabel: 'waiting time (minutes)', yLabel: 'cumulative share' }).axes(bins, [0, 0.25, 0.5, 0.75, 1], v => v, v => Math.round(v * 100) + '%');
        let c = 0; const pts = [[0, 0]]; cnt.forEach((k, i) => { c += k; pts.push([bins[i + 1], c / 50]); });
        P.line(pts, 's1'); pts.forEach(p => P.dot(p[0], p[1], 's1', 4, `≤ ${p[0]} min: ${F(p[1] * 100, 0)}%`));
      } else {
        const P = Plot(f.stage, { x: [0, 35], y: [0, 18], xLabel: 'waiting time (minutes)', yLabel: 'frequency' }).axes(bins);
        cnt.forEach((k, i) => P.bar(bins[i], bins[i + 1], k, 's1', `[${bins[i]}, ${bins[i + 1]}): ${k}`));
        if (mode === 'poly') P.line([[-2.5, 0]].concat(cnt.map((k, i) => [bins[i] + 2.5, k])).concat([[37.5, 0]]), 's2');
      }
      f.readout.innerHTML = `frequencies: ${cnt.join(', ')} (sum 50) &nbsp;·&nbsp; mean = 10.0 min, median = 8 min, sample sd = 7.04 → right-skewed (mean &gt; median)`;
    };
    select(f.controls, 'Graph', [['hist', 'Histogram'], ['poly', 'Histogram + frequency polygon'], ['ogive', 'Ogive (cumulative %)']], mode, v => { mode = v; draw(); });
    draw();
  };

  // 23. Lab: weights histogram with selectable bin width
  VIZ.weights = function (host) {
    const f = frame(host, 'Indiana Hoosiers roster weights (lbs), n = 110: effect of bin width', 'Data: Excel_Instruction sheet 4. Narrow bins (20 lbs) reveal two clusters (≈ 180–240 and ≈ 280–320 lbs, plausibly skill positions vs linemen); wide bins (50 lbs) hide this.');
    let bw = 20;
    const draw = () => {
      f.stage.innerHTML = '';
      const lo = Math.floor(160 / bw) * bw, edges = []; for (let a = lo; a <= 331; a += bw) edges.push(a);
      const cnt = edges.map(a => DATA.weights.filter(v => v >= a && v < a + bw).length);
      const P = Plot(f.stage, { x: [lo, edges[edges.length - 1] + bw], y: [0, Math.max(...cnt) + 4], xLabel: 'weight (lbs)', yLabel: 'number of players' }).axes(edges.concat([edges[edges.length - 1] + bw]));
      cnt.forEach((k, i) => P.bar(edges[i], edges[i] + bw, k, 's1', `[${edges[i]}, ${edges[i] + bw}): ${k} players`));
      f.readout.innerHTML = `bin width ${bw}: counts ${cnt.join(', ')} &nbsp;·&nbsp; mean 234.55, median 221.5, sample sd 43.09`;
    };
    select(f.controls, 'Bin width', [['20', '20 lbs'], ['50', '50 lbs'], ['10', '10 lbs']], '20', v => { bw = +v; draw(); });
    draw();
  };

  // 24. Lab: home value vs income scatter + LS line
  VIZ.metro = function (host) {
    const d = DATA.metro, o = S.ols(d.inc, d.hv);
    const f = frame(host, 'Average home value vs average personal income, 43 US metro areas (thousands of $)', 'Data: Excel_Instruction sheet 3. Least-squares line ŷ = b₀ + b₁x. Hover a point for the metro area.');
    let x0 = 40;
    const draw = () => {
      f.stage.innerHTML = '';
      const P = Plot(f.stage, { x: [28, 70], y: [0, 700], xLabel: 'average personal income ($000)', yLabel: 'average home value ($000)' }).axes();
      d.inc.forEach((x, i) => P.dot(x, d.hv[i], 's1', 4, `${d.names[i]}<br>income ${x}, home value ${d.hv[i]}`));
      P.line([[28, o.b0 + 28 * o.b1], [70, o.b0 + 70 * o.b1]], 's2');
      P.dot(x0, o.b0 + o.b1 * x0, 's2', 6);
      f.readout.innerHTML = `ŷ = ${F(o.b0, 2)} + ${F(o.b1, 4)}·x &nbsp;·&nbsp; r = ${F(o.r, 4)}, R² = ${F(o.R2, 4)} &nbsp;·&nbsp; prediction at x = ${x0}: <b>${F(o.b0 + o.b1 * x0, 2)}</b> thousand $`;
    };
    slider(f.controls, 'income x =', 30, 68, 0.5, x0, v => { x0 = v; draw(); });
    draw();
  };

  // 25. Partialling out illustration (simulated)
  VIZ.partial = function (host) {
    const f = frame(host, '“Partialling out”: β̂₁ from y on (x₁, x₂) equals the slope of y on r̂₁', 'Simulated (n = 300) from y = 1 + 2x₁ + 3x₂ + u with Corr(x₁, x₂) = ρ. Step 1: regress x₁ on x₂, keep the residuals r̂₁ (the part of x₁ uncorrelated with x₂). Step 2: β̂₁ = Σr̂ᵢ₁yᵢ / Σr̂ᵢ₁². The two numbers match exactly (Frisch–Waugh).');
    let rho = 0.7;
    const draw = () => {
      f.stage.innerHTML = '';
      const R = S.rng(17), x1 = [], x2 = [], y = [];
      for (let i = 0; i < 300; i++) { const a = R.n(), b = R.n(); x2.push(a); x1.push(rho * a + Math.sqrt(1 - rho * rho) * b); y.push(1 + 2 * x1[i] + 3 * a + R.n()); }
      const full = S.ols2(x1, x2, y), aux = S.ols(x2, x1), r = aux.res;
      const num = r.reduce((s, v, i) => s + v * y[i], 0), den = r.reduce((s, v) => s + v * v, 0), simple = S.ols(x1, y);
      const P = Plot(f.stage, { x: [-3, 3], y: [-12, 14], xLabel: 'r̂₁ (x₁ purged of x₂)', yLabel: 'y' }).axes();
      r.forEach((v, i) => P.dot(v, y[i], 's1', 2.6));
      const my = S.mean(y); P.line([[-3, my - 3 * num / den], [3, my + 3 * num / den]], 's2');
      f.readout.innerHTML = `multiple regression β̂₁ = <b>${F(full.b1, 4)}</b> &nbsp;·&nbsp; Σr̂y/Σr̂² = <b>${F(num / den, 4)}</b> &nbsp;·&nbsp; simple regression of y on x₁ alone: ${F(simple.b1, 4)} (biased by x₂)`;
    };
    slider(f.controls, 'ρ = Corr(x₁, x₂) =', -0.9, 0.9, 0.05, rho, v => { rho = v; draw(); });
    draw();
  };

  window.VIZ = VIZ; window.VIZDATA = DATA;
  window.mountViz = function (root) { root.querySelectorAll('[data-viz]').forEach(h => { if (h.dataset.mounted) return; const fn = VIZ[h.dataset.viz]; if (fn) { h.dataset.mounted = '1'; try { fn(h); } catch (e) { h.textContent = 'Chart failed to load: ' + e.message; console.error(e); } } }); };
})();
