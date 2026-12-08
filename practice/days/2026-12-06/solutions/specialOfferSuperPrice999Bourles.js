const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (!toks[0]) return;
  const p = BigInt(toks[0]);
  const d = BigInt(toks[1]);
  let pw = 1000000000000000000n;
  for (let k = 18; k >= 1; k--) {
    const cand = ((p + 1n) / pw) * pw - 1n;
    if (cand >= 0n && p - cand <= d) {
      console.log(cand.toString());
      return;
    }
    pw /= 10n;
  }
  console.log(p.toString());
}

solve();
