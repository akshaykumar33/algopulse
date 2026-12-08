const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const k = +data[ptr++];
  let extra = k - n;
  const a = new Int32Array(n);
  let curRun = 0;
  let fresh = 1;
  for (let i = 0; i < n; i++) {
    const g = extra < curRun ? extra : curRun;
    if (g === curRun) {
      a[i] = fresh++;
      curRun++;
    } else {
      a[i] = a[i - 1 - g];
      curRun = g + 1;
    }
    extra -= g;
  }
  out.push(a.join(' '));
}
console.log(out.join('\n'));
