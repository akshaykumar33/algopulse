const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const k = +data[ptr++];
  const b = +data[ptr++];
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = +data[ptr++];
  a.sort();
  let cur = a[0];
  let len = 1;
  for (let i = 1; i < n; i++) {
    if (a[i] >= b && (k === 0 || cur <= Math.floor((a[i] - b) / k))) {
      cur = a[i];
      len++;
    }
  }
  out.push(len);
}
console.log(out.join('\n'));
