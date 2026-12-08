const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const q = +data[ptr++];
  const m = +data[ptr++];
  const a = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) a[i] = +data[ptr++];
  const diff = new Int32Array(m + 2);
  const cntMap = new Map();
  for (let i = 0; i < q; i++) {
    const l = +data[ptr++];
    const r = +data[ptr++];
    const key = l * 200005 + r;
    cntMap.set(key, (cntMap.get(key) || 0) + 1);
  }
  for (const [key, w] of cntMap.entries()) {
    const l = Math.floor(key / 200005);
    const r = key - l * 200005;
    const al = a[l];
    const ar = a[r];
    if (al > m) continue;
    const per = al + ar;
    for (let k = al; k <= m; k += per) {
      diff[k] += w;
      const end = k + ar;
      if (end <= m) diff[end] -= w;
    }
  }
  let cur = 0, best = 0;
  for (let i = 1; i <= m; i++) {
    cur += diff[i];
    if (cur > best) best = cur;
  }
  out.push(best);
}
console.log(out.join('\n'));
