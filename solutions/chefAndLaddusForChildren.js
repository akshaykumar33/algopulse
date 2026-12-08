const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const k = +data[ptr++];
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = +data[ptr++];
  a.sort();
  let best = a[k - 1] - a[0];
  for (let i = 1; i + k - 1 < n; i++) {
    const d = a[i + k - 1] - a[i];
    if (d < best) best = d;
  }
  out.push(best);
}
console.log(out.join('\n'));
