const fs = require('fs');
const data = fs.readFileSync(0);
let pos = 0;
const nextInt = () => {
  while (pos < data.length && data[pos] <= 32) pos++;
  let x = 0;
  while (pos < data.length && data[pos] > 32) x = x * 10 + (data[pos++] - 48);
  return x;
};

function solve() {
  if (!data.length) return;
  const MOD = 998244353n;
  const INV4 = 748683265n;
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = BigInt(nextInt());
    const n1 = (n + 1n) % MOD;
    const ans = (((n % MOD) * n1 % MOD) * n1 % MOD) * INV4 % MOD;
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
