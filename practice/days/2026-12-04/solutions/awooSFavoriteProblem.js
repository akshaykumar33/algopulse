const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let q = 0; q < T; q++) {
    const n = parseInt(toks[ptr++], 10);
    const s = toks[ptr++];
    const t = toks[ptr++];
    let i = 0;
    let j = 0;
    let ok = true;
    while (i < n || j < n) {
      while (i < n && s[i] === 'b') i++;
      while (j < n && t[j] === 'b') j++;
      if ((i === n) !== (j === n)) {
        ok = false;
        break;
      }
      if (i === n) break;
      if (s[i] !== t[j]) {
        ok = false;
        break;
      }
      if (s[i] === 'a' && i > j) {
        ok = false;
        break;
      }
      if (s[i] === 'c' && i < j) {
        ok = false;
        break;
      }
      i++;
      j++;
    }
    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
