const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    let n = BigInt(toks[ptr++]);
    let ans = 0n;
    while (n > 1n) {
      let mask = 1n;
      while (mask <= n) mask <<= 1n;
      mask -= 1n;
      if (mask === n) {
        n -= 1n;
        continue;
      }
      const partner = mask ^ n;
      ans += (n - partner + 1n) * mask;
      n = partner - 1n;
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
