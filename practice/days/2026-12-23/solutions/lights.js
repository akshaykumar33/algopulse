const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const n = parseInt(tokens[ptr++], 10);
  const L = parseFloat(tokens[ptr++]);
  const R = parseFloat(tokens[ptr++]);
  const x = new Float64Array(n);
  const y = new Float64Array(n);
  const t = new Float64Array(n);
  let maxY = 0;
  for (let i = 0; i < n; i++) {
    x[i] = parseFloat(tokens[ptr++]);
    y[i] = parseFloat(tokens[ptr++]);
    const z = parseFloat(tokens[ptr++]);
    t[i] = Math.tan((z * Math.PI) / 180);
    if (y[i] > maxY) maxY = y[i];
  }

  const segL = new Float64Array(n);
  const segR = new Float64Array(n);
  const idx = new Int32Array(n);

  function ok(h) {
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      if (y[i] < h) continue;
      const d = (y[i] - h) * t[i];
      const l = x[i] - d;
      const r = x[i] + d;
      if (r < L - 1e-12 || l > R + 1e-12) continue;
      segL[cnt] = l;
      segR[cnt] = r;
      idx[cnt] = cnt;
      cnt++;
    }
    if (cnt === 0) return false;
    const sub = idx.subarray(0, cnt);
    sub.sort((a, b) => segL[a] - segL[b]);
    let cur = L;
    for (let i = 0; i < cnt; i++) {
      const k = sub[i];
      if (segL[k] > cur + 1e-12) return false;
      if (segR[k] > cur) cur = segR[k];
      if (cur >= R - 1e-12) return true;
    }
    return cur >= R - 1e-12;
  }

  let lo = 0;
  let hi = maxY;
  for (let iter = 0; iter < 55; iter++) {
    const mid = (lo + hi) * 0.5;
    if (ok(mid)) lo = mid;
    else hi = mid;
  }
  console.log(lo.toFixed(9));
}

solve();
