const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const b = new Float64Array(n);
  for (let i = 0; i < n; i++) b[i] = +data[ptr++];
  const idx = new Int32Array(n);
  for (let i = 0; i < n; i++) idx[i] = i;
  idx.sort((i, j) => b[i] - b[j]);
  if (b[idx[0]] !== 0) {
    out.push('-1');
    continue;
  }
  const groups = [];
  let i = 0;
  while (i < n) {
    let j = i;
    while (j < n && b[idx[j]] === b[idx[i]]) j++;
    groups.push([b[idx[i]], j - i, i, j]);
    i = j;
  }
  let ok = true;
  let prev = 0;
  const a = new Float64Array(n);
  for (let g = 0; g < groups.length; g++) {
    let val;
    if (g + 1 < groups.length) {
      const diff = groups[g + 1][0] - groups[g][0];
      const cnt = groups[g][1];
      if (diff % cnt !== 0) { ok = false; break; }
      val = diff / cnt;
      if (val <= prev) { ok = false; break; }
    } else {
      val = prev + 1;
    }
    prev = val;
    const l = groups[g][2], r = groups[g][3];
    for (let k = l; k < r; k++) a[idx[k]] = val;
  }
  if (!ok) out.push('-1');
  else out.push(a.join(' '));
}
console.log(out.join('\n'));
