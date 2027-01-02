const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const prevM = nextInt();
    let minV = 1e9;
    let maxV = 0;
    for (let j = 0; j < prevM; j++) {
      const v = nextInt();
      if (v < minV) minV = v;
      if (v > maxV) maxV = v;
    }
    if (n === 1) {
      out.push('0');
      continue;
    }
    let bestPlus = BigInt(-minV);
    let bestMinus = BigInt(maxV);
    for (let i = 1; i < n; i++) {
      const m = nextInt();
      const a = new Int32Array(m);
      for (let j = 0; j < m; j++) a[j] = nextInt();
      const w = BigInt(i);
      const nw = BigInt(i + 1);
      let nextPlus = null;
      let nextMinus = null;
      let bestDp = 0n;
      for (let j = 0; j < m; j++) {
        const last = a[j];
        const first = a[j + 1 === m ? 0 : j + 1];
        const bf = BigInt(first);
        const c1 = bestMinus - w * bf;
        const c2 = bestPlus + w * bf;
        const dp = c1 > c2 ? c1 : c2;
        if (i === n - 1) {
          if (j === 0 || dp > bestDp) bestDp = dp;
        } else {
          const bl = BigInt(last);
          const p = dp - nw * bl;
          const mn = dp + nw * bl;
          if (nextPlus === null || p > nextPlus) nextPlus = p;
          if (nextMinus === null || mn > nextMinus) nextMinus = mn;
        }
      }
      if (i === n - 1) {
        out.push(bestDp.toString());
      } else {
        bestPlus = nextPlus;
        bestMinus = nextMinus;
      }
    }
  }
}

solve();
console.log(out.join('\n'));
