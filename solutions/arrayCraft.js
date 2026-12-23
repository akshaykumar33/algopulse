const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const n = Number(data[ptr++]);
  const x = Number(data[ptr++]) - 1;
  const y = Number(data[ptr++]) - 1;
  const a = new Array(n);
  for (let i = y; i <= x; i++) a[i] = 1;
  let v = -1;
  for (let i = x + 1; i < n; i++) {
    a[i] = v;
    v = -v;
  }
  v = -1;
  for (let i = y - 1; i >= 0; i--) {
    a[i] = v;
    v = -v;
  }
  out.push(a.join(' '));
}

console.log(out.join('\n'));
