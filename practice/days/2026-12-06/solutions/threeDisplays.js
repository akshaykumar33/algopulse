const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const s = new Int32Array(n);
  const c = new Int32Array(n);
  for (let i = 0; i < n; i++) s[i] = parseInt(toks[ptr++], 10);
  for (let i = 0; i < n; i++) c[i] = parseInt(toks[ptr++], 10);
  let ans = Infinity;
  for (let j = 1; j + 1 < n; j++) {
    let bestL = Infinity;
    for (let i = 0; i < j; i++) {
      if (s[i] < s[j] && c[i] < bestL) bestL = c[i];
    }
    if (bestL === Infinity) continue;
    let bestR = Infinity;
    for (let k = j + 1; k < n; k++) {
      if (s[k] > s[j] && c[k] < bestR) bestR = c[k];
    }
    if (bestR === Infinity) continue;
    const tot = bestL + c[j] + bestR;
    if (tot < ans) ans = tot;
  }
  console.log(ans === Infinity ? -1 : ans);
}

solve();
