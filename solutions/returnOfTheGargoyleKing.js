const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const freq = new Map();
const countT = new Map();
for (let i = 0; i < n; i++) {
  let row = '';
  let tCnt = 0;
  for (let j = 0; j < n; j++) {
    const ch = data[ptr++];
    row += ch;
    if (ch === 'T') tCnt++;
  }
  freq.set(row, (freq.get(row) || 0) + 1);
  countT.set(row, tCnt);
}
let ans = 0;
for (const [row, cnt] of freq.entries()) {
  const tc = countT.get(row);
  if (cnt === tc && tc > ans) ans = tc;
}
console.log(ans);
