const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);
const nextBigInt = () => BigInt(data[ptr++]);

const MOD = 998244353n;
const countZero = (m) => (m < 0n ? 0n : 1n + (m + 1n) / 4n);
const countOne = (m) => (m < 1n ? 0n : (m + 3n) / 4n);

const out = [];

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextBigInt();
    const x = nextBigInt();
    const zL = countZero(x - 1n);
    const zR = countZero(n) - zL;
    const oL = countOne(x - 1n);
    const oR = countOne(n) - oL;
    const ans = ((zL % MOD) * (zR % MOD) + (oL % MOD) * (oR % MOD)) % MOD;
    out.push(ans.toString());
  }
}

solve();
console.log(out.join('\n'));
