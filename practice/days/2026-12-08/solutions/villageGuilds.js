const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const p = new Int32Array(n + 1);
  const dep = new Int32Array(n + 1);
  for (let i = 2; i <= n; i++) {
    p[i] = +data[ptr++];
    dep[i] = dep[p[i]] + 1;
  }
  const h = new Int32Array(dep);
  const m1 = new Int32Array(n + 1).fill(-1);
  const m2 = new Int32Array(n + 1).fill(-1);
  const c1 = new Int32Array(n + 1);
  for (let i = n; i >= 2; i--) {
    const par = p[i];
    const hv = h[i];
    if (hv > h[par]) h[par] = hv;
    if (hv > m1[par]) {
      m2[par] = m1[par];
      m1[par] = hv;
      c1[par] = i;
    } else if (hv > m2[par]) {
      m2[par] = hv;
    }
  }
  let ans = h[1] + 1;
  for (let i = 2; i <= n; i++) {
    const par = p[i];
    if (m2[par] === -1) continue;
    const lim = c1[par] === i ? m2[par] : h[i];
    if (lim >= dep[i]) ans += lim - dep[i] + 1;
  }
  out.push(ans);
}
console.log(out.join('\n'));
