const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const x = new Float64Array(n);
  const y = new Float64Array(n);
  for (let i = 0; i < n; i++) x[i] = +data[ptr++] * 2;
  for (let i = 0; i < n; i++) y[i] = +data[ptr++] * 2;
  let best = 2 * n;
  function evalPt(tx, ty) {
    let c = 0;
    for (let k = 0; k < n; k++) {
      if (x[k] === tx && y[k] === ty) continue;
      if (x[k] === tx || y[k] === ty || (x[k] - y[k]) === (tx - ty) || (x[k] + y[k]) === (tx + ty)) c++;
      else c += 2;
      if (c >= best) return;
    }
    best = c;
  }
  for (let i = 0; i < n; i++) evalPt(x[i], y[i]);
  for (let i = 0; i < n; i++) {
    const xi = x[i], yi = y[i];
    const d1i = xi - yi, d2i = xi + yi;
    for (let j = i + 1; j < n; j++) {
      const xj = x[j], yj = y[j];
      const d1j = xj - yj, d2j = xj + yj;
      evalPt(xi, yj);
      evalPt(xj, yi);
      evalPt(xi, xi - d1j);
      evalPt(xi, d2j - xi);
      evalPt(yj + d1i, yj);
      evalPt(d2i - yj, yj);
      evalPt(xj, xj - d1i);
      evalPt(xj, d2i - xj);
      evalPt(yi + d1j, yi);
      evalPt(d2j - yi, yi);
      evalPt((d2i + d1j) / 2, (d2i - d1j) / 2);
      evalPt((d2j + d1i) / 2, (d2j - d1i) / 2);
    }
  }
  out.push(best);
}
console.log(out.join('\n'));
