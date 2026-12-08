const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (!toks[0]) return;
  const s = toks[0];
  const t = toks[1];
  const firstS = new Int32Array(26).fill(-1);
  for (let i = 1; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    if (firstS[c] === -1) firstS[c] = i;
  }
  const lastT = new Int32Array(26).fill(-1);
  for (let j = t.length - 2; j >= 0; j--) {
    const c = t.charCodeAt(j) - 97;
    if (lastT[c] === -1) lastT[c] = j;
  }
  let bestLen = Infinity;
  let bestC = -1;
  for (let c = 0; c < 26; c++) {
    if (firstS[c] !== -1 && lastT[c] !== -1) {
      const len = firstS[c] + (t.length - lastT[c]);
      if (len < bestLen) {
        bestLen = len;
        bestC = c;
      }
    }
  }
  if (bestC === -1) console.log(-1);
  else console.log(s.slice(0, firstS[bestC]) + t.slice(lastT[bestC]));
}

solve();
