/* Numerical helpers: distributions, quantiles, RNG, OLS. No dependencies. */
(function () {
  const S = {};

  // ---------- special functions ----------
  S.lgamma = function (z) {
    const g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
      -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (z < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * z))) - S.lgamma(1 - z);
    z -= 1; let x = c[0];
    for (let i = 1; i < g + 2; i++) x += c[i] / (z + i);
    const t = z + g + 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  };

  S.erf = function (x) {
    // Abramowitz-Stegun 7.1.26 refined via series for small |x|
    const sign = x < 0 ? -1 : 1; x = Math.abs(x);
    if (x < 3) { // series converges well
      let sum = x, term = x, n = 0;
      while (Math.abs(term) > 1e-16 * Math.abs(sum) && n < 200) { n++; term *= -x * x / n; sum += term / (2 * n + 1); }
      return sign * 2 / Math.sqrt(Math.PI) * sum;
    }
    // continued fraction for erfc
    let f = 0; for (let k = 60; k >= 1; k--) f = (k / 2) / (x + f);
    const erfc = Math.exp(-x * x) / Math.sqrt(Math.PI) / (x + f);
    return sign * (1 - erfc);
  };

  S.normPdf = (x, mu = 0, sd = 1) => Math.exp(-0.5 * ((x - mu) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI));
  S.normCdf = (x, mu = 0, sd = 1) => 0.5 * (1 + S.erf((x - mu) / (sd * Math.SQRT2)));
  S.normInv = function (p) { // Acklam
    if (p <= 0) return -Infinity; if (p >= 1) return Infinity;
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
    const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
    const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
    const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    const pl = 0.02425; let q, r;
    if (p < pl) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 1 - pl) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    q = p - 0.5; r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  };

  // regularized incomplete beta I_x(a,b)
  function betacf(x, a, b) {
    const MAXIT = 300, EPS = 3e-14, FPMIN = 1e-300;
    let qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap;
    if (Math.abs(d) < FPMIN) d = FPMIN; d = 1 / d; let h = d;
    for (let m = 1; m <= MAXIT; m++) {
      const m2 = 2 * m;
      let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN; c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN; d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN; c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN; d = 1 / d;
      const del = d * c; h *= del; if (Math.abs(del - 1) < EPS) break;
    }
    return h;
  }
  S.ibeta = function (x, a, b) {
    if (x <= 0) return 0; if (x >= 1) return 1;
    const bt = Math.exp(S.lgamma(a + b) - S.lgamma(a) - S.lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    if (x < (a + 1) / (a + b + 2)) return bt * betacf(x, a, b) / a;
    return 1 - bt * betacf(1 - x, b, a) / b;
  };
  // regularized lower incomplete gamma P(a,x)
  S.gammaP = function (a, x) {
    if (x <= 0) return 0;
    if (x < a + 1) { let sum = 1 / a, del = sum, ap = a; for (let n = 0; n < 500; n++) { ap++; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-15) break; } return sum * Math.exp(-x + a * Math.log(x) - S.lgamma(a)); }
    let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
    for (let i = 1; i < 500; i++) { const an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-15) break; }
    return 1 - Math.exp(-x + a * Math.log(x) - S.lgamma(a)) * h;
  };

  // t distribution
  S.tPdf = (t, v) => Math.exp(S.lgamma((v + 1) / 2) - S.lgamma(v / 2)) / Math.sqrt(v * Math.PI) * Math.pow(1 + t * t / v, -(v + 1) / 2);
  S.tCdf = function (t, v) {
    if (!isFinite(v) || v > 1e7) return S.normCdf(t);
    const x = v / (v + t * t); const tail = 0.5 * S.ibeta(x, v / 2, 0.5);
    return t > 0 ? 1 - tail : tail;
  };
  // F distribution
  S.fPdf = function (x, d1, d2) {
    if (x <= 0) return 0;
    return Math.exp(0.5 * (d1 * Math.log(d1 * x) + d2 * Math.log(d2) - (d1 + d2) * Math.log(d1 * x + d2)) - Math.log(x) - (S.lgamma(d1 / 2) + S.lgamma(d2 / 2) - S.lgamma((d1 + d2) / 2)));
  };
  S.fCdf = (x, d1, d2) => x <= 0 ? 0 : S.ibeta(d1 * x / (d1 * x + d2), d1 / 2, d2 / 2);
  // chi-square
  S.chi2Pdf = (x, k) => x <= 0 ? 0 : Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.LN2 - S.lgamma(k / 2));
  S.chi2Cdf = (x, k) => S.gammaP(k / 2, x / 2);

  // generic inverse by bisection for increasing cdf
  S.invert = function (cdf, p, lo, hi) {
    for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (cdf(mid) < p) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  };
  S.tInv = (p, v) => S.invert(t => S.tCdf(t, v), p, -1e3, 1e3);
  S.fInv = (p, d1, d2) => S.invert(x => S.fCdf(x, d1, d2), p, 0, 1e4);
  S.chi2Inv = (p, k) => S.invert(x => S.chi2Cdf(x, k), p, 0, 1e4);

  // ---------- random numbers (seeded so figures are reproducible) ----------
  S.rng = function (seed = 12345) {
    let a = seed >>> 0;
    const u = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    let spare = null;
    const n = () => { if (spare !== null) { const s = spare; spare = null; return s; } let x, y, r; do { x = 2 * u() - 1; y = 2 * u() - 1; r = x * x + y * y; } while (r >= 1 || r === 0); const f = Math.sqrt(-2 * Math.log(r) / r); spare = y * f; return x * f; };
    return { u, n, exp: (rate = 1) => -Math.log(1 - u()) / rate };
  };

  // ---------- descriptive & OLS ----------
  S.mean = a => a.reduce((s, v) => s + v, 0) / a.length;
  S.ss = a => { const m = S.mean(a); return a.reduce((s, v) => s + (v - m) ** 2, 0); };
  S.ols = function (x, y) {
    const n = x.length, mx = S.mean(x), my = S.mean(y);
    let sxy = 0, sxx = 0, syy = 0;
    for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; }
    const b1 = sxy / sxx, b0 = my - b1 * mx;
    const fit = x.map(v => b0 + b1 * v), res = y.map((v, i) => v - fit[i]);
    const SSR = res.reduce((s, e) => s + e * e, 0), SST = syy, SSE = fit.reduce((s, f) => s + (f - my) ** 2, 0);
    const sig2 = SSR / (n - 2);
    return { b0, b1, fit, res, SSR, SST, SSE, R2: 1 - SSR / SST, sigma: Math.sqrt(sig2), se1: Math.sqrt(sig2 / sxx), sxx, mx, my, r: sxy / Math.sqrt(sxx * syy) };
  };
  // OLS with two regressors (y on 1, x1, x2) via normal equations
  S.ols2 = function (x1, x2, y) {
    const n = y.length, m1 = S.mean(x1), m2 = S.mean(x2), my = S.mean(y);
    let s11 = 0, s22 = 0, s12 = 0, s1y = 0, s2y = 0;
    for (let i = 0; i < n; i++) { const a = x1[i] - m1, b = x2[i] - m2, c = y[i] - my; s11 += a * a; s22 += b * b; s12 += a * b; s1y += a * c; s2y += b * c; }
    const det = s11 * s22 - s12 * s12;
    const b1 = (s22 * s1y - s12 * s2y) / det, b2 = (s11 * s2y - s12 * s1y) / det;
    return { b0: my - b1 * m1 - b2 * m2, b1, b2 };
  };
  S.fmt = (v, d = 3) => (v === undefined || v === null || isNaN(v)) ? '–' : (Math.abs(v) >= 1e5 || (Math.abs(v) < 1e-3 && v !== 0) ? v.toExponential(2) : (+v).toFixed(d));

  window.Stats = S;
})();
