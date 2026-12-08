const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
function dsum(x) {
  let s = 0;
  while (x > 0) { s += x % 10; x = (x / 10) | 0; }
  return s;
}
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const p = dsum(n) & 1;
  let x = n + 1;
  while ((dsum(x) & 1) === p) x++;
  out.push(x);
}
console.log(out.join('\n'));
