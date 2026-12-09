const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;

function nextToken() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  const start = pos;
  while (pos < buf.length && buf[pos] > 32) pos++;
  return buf.toString('utf8', start, pos);
}

function solve() {
  const n = parseInt(nextToken(), 10);
  const mn = new Int32Array(26).fill(1e9);
  const cur = new Int32Array(26);
  for (let i = 0; i < n; i++) {
    cur.fill(0);
    const s = nextToken();
    for (let j = 0; j < s.length; j++) cur[s.charCodeAt(j) - 97]++;
    for (let c = 0; c < 26; c++) {
      if (cur[c] < mn[c]) mn[c] = cur[c];
    }
  }
  let res = '';
  for (let c = 0; c < 26; c++) {
    if (mn[c] > 0 && mn[c] < 1e9) {
      res += String.fromCharCode(97 + c).repeat(mn[c]);
    }
  }
  process.stdout.write((res.length > 0 ? res : 'no such string') + '\n');
}

solve();
