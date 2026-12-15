const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const minCnt = new Int32Array(26);
  minCnt.fill(1e9);
  const cur = new Int32Array(26);
  for (let i = 0; i < n; i++) {
    const s = tokens[ptr++];
    cur.fill(0);
    for (let j = 0; j < s.length; j++) {
      cur[s.charCodeAt(j) - 97]++;
    }
    for (let c = 0; c < 26; c++) {
      if (cur[c] < minCnt[c]) minCnt[c] = cur[c];
    }
  }
  let res = '';
  for (let c = 0; c < 26; c++) {
    if (minCnt[c] > 0) {
      res += String.fromCharCode(97 + c).repeat(minCnt[c]);
    }
  }
  console.log(res.length > 0 ? res : 'no such string');
}

solve();
