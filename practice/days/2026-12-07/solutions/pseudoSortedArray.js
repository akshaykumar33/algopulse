const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = +data[ptr++];
  for (let i = 0; i < n - 1; i++) {
    if (a[i] > a[i + 1]) {
      const tmp = a[i]; a[i] = a[i + 1]; a[i + 1] = tmp;
      break;
    }
  }
  let ok = true;
  for (let i = 0; i < n - 1; i++) {
    if (a[i] > a[i + 1]) { ok = false; break; }
  }
  out.push(ok ? 'YES' : 'NO');
}
console.log(out.join('\n'));
