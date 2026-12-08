const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
    let ans = 0n;
    for (let i = 0; i < n - 2; i++) {
      let j = i + 1;
      let rowSum = 0;
      const ai = a[i];
      for (let k = i + 2; k < n; k++) {
        const ak = a[k];
        while (j + 1 < k && 2 * a[j + 1] <= ai + ak) j++;
        let best = (a[j] - ai) * (ak - a[j]);
        if (j + 1 < k) {
          const alt = (a[j + 1] - ai) * (ak - a[j + 1]);
          if (alt > best) best = alt;
        }
        rowSum += best;
      }
      ans += BigInt(rowSum);
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
