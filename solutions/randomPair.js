const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = +data[ptr++];
  let mx = -1, cnt = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const s = a[i] + a[j];
      if (s > mx) { mx = s; cnt = 1; }
      else if (s === mx) cnt++;
    }
  }
  const tot = (n * (n - 1)) / 2;
  out.push((cnt / tot).toFixed(8));
}
console.log(out.join('\n'));
