const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const s = data[ptr++];
  const n = s.length;
  const a = new Int8Array(n);
  for (let i = 0; i < n; i++) a[i] = s.charCodeAt(i) - 48;
  for (let i = 0; i < n; i++) {
    let best = a[i];
    let bestJ = i;
    const lim = Math.min(n - 1, i + 9);
    for (let j = i + 1; j <= lim; j++) {
      const val = a[j] - (j - i);
      if (val > best) {
        best = val;
        bestJ = j;
      }
    }
    for (let j = bestJ; j > i; j--) {
      const tmp = a[j] - 1;
      a[j] = a[j - 1];
      a[j - 1] = tmp;
    }
  }
  let res = '';
  for (let i = 0; i < n; i++) res += a[i];
  out.push(res);
}

console.log(out.join('\n'));
