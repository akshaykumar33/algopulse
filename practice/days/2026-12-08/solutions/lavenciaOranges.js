const fs = require('fs');
const MAXC = 650;
const maxN = new Int32Array(MAXC + 1);
for (let c = 1; c <= MAXC; c++) {
  let s = 0;
  for (let i = 1; i <= c; i++) s += i * Math.floor(c / i);
  maxN[c] = s;
}
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let c = 1;
  while (maxN[c] < n) c++;
  let rem = n;
  let bag = 1;
  const arr = new Int32Array(n);
  let pos = 0;
  for (let s = c; s >= 1 && rem > 0; s--) {
    const lim = Math.floor(c / s);
    const take = Math.min(lim, Math.floor(rem / s));
    for (let k = 0; k < take; k++) {
      for (let z = 0; z < s; z++) arr[pos++] = bag;
      bag++;
      rem -= s;
    }
  }
  out.push(String(c), arr.join(' '));
}
console.log(out.join('\n'));
