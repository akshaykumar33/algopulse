const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const s = input[ptr++];
  const p = input[ptr++];
  const n = s.length;
  const m = p.length;
  if (m > n) {
    console.log('-1');
    return;
  }
  const diff = new Int32Array(26);
  for (let i = 0; i < m; i++) {
    diff[s.charCodeAt(i) - 97]++;
    diff[p.charCodeAt(i) - 97]--;
  }
  let nonZero = 0;
  for (let c = 0; c < 26; c++) {
    if (diff[c] !== 0) nonZero++;
  }
  const res = [];
  if (nonZero === 0) res.push(0);
  for (let i = m; i < n; i++) {
    const cIn = s.charCodeAt(i) - 97;
    if (diff[cIn] === 0) nonZero++;
    diff[cIn]++;
    if (diff[cIn] === 0) nonZero--;

    const cOut = s.charCodeAt(i - m) - 97;
    if (diff[cOut] === 0) nonZero++;
    diff[cOut]--;
    if (diff[cOut] === 0) nonZero--;

    if (nonZero === 0) res.push(i - m + 1);
  }
  console.log(res.length === 0 ? '-1' : res.join(' '));
}

solve();
