const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const res = new Int32Array(n);
  for (let i = 1; i <= n; i++) res[i - 1] = i & -i;
  out.push(res.join(' '));
}
console.log(out.join('\n'));
