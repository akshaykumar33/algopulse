const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

function solve() {
  const n = nextInt();
  const bitCnt = new Int32Array(31);
  for (let i = 0; i < n; i++) {
    let x = nextInt();
    let b = 0;
    while (x > 0) {
      if (x & 1) bitCnt[b]++;
      x >>= 1;
      b++;
    }
  }
  let ans = 0n;
  for (let b = 0; b < 31; b++) {
    const c = BigInt(bitCnt[b]);
    if (c >= 2n) {
      ans += (c * (c - 1n) / 2n) * (1n << BigInt(b));
    }
  }
  console.log(ans.toString());
}

solve();
