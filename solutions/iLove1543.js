const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const m = +data[ptr++];
  const g = new Array(n);
  for (let i = 0; i < n; i++) g[i] = data[ptr++];
  const layers = Math.min(n, m) >> 1;
  let ans = 0;
  for (let l = 0; l < layers; l++) {
    const arr = [];
    for (let c = l; c < m - l; c++) arr.push(g[l][c]);
    for (let r = l + 1; r < n - l; r++) arr.push(g[r][m - 1 - l]);
    for (let c = m - 2 - l; c >= l; c--) arr.push(g[n - 1 - l][c]);
    for (let r = n - 2 - l; r > l; r--) arr.push(g[r][l]);
    const len = arr.length;
    for (let i = 0; i < len; i++) {
      if (
        arr[i] === '1' &&
        arr[(i + 1) % len] === '5' &&
        arr[(i + 2) % len] === '4' &&
        arr[(i + 3) % len] === '3'
      ) {
        ans++;
      }
    }
  }
  out.push(ans);
}
console.log(out.join('\n'));
