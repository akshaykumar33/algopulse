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
  let p1 = 0, p2 = 0;
  for (let i = 0; i < n; i++) {
    const a = dsum(+data[ptr++]);
    const b = dsum(+data[ptr++]);
    if (a > b) p1++;
    else if (b > a) p2++;
    else { p1++; p2++; }
  }
  if (p1 > p2) out.push('0 ' + p1);
  else if (p2 > p1) out.push('1 ' + p2);
  else out.push('2 ' + p1);
}
console.log(out.join('\n'));
