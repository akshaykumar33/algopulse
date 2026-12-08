const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const xs = new Int32Array(n);
  const ys = new Int32Array(n);
  const idx = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    xs[i] = +data[ptr++];
    ys[i] = +data[ptr++];
    idx[i] = i;
  }
  idx.sort((i, j) => xs[i] !== xs[j] ? xs[i] - xs[j] : ys[j] - ys[i]);
  let ans = 0;
  for (let i = 1; i < n; i++) {
    const dx = xs[idx[i]] - xs[idx[i - 1]];
    const dy = ys[idx[i]] - ys[idx[i - 1]];
    ans += Math.hypot(dx, dy);
  }
  out.push(ans.toFixed(2));
}
console.log(out.join('\n'));
