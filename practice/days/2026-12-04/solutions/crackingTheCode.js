const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  const t = s[0] + s[2] + s[4] + s[3] + s[1];
  const x = BigInt(t);
  let res = 1n;
  const mod = 100000n;
  for (let i = 0; i < 5; i++) res = (res * x) % mod;
  console.log(res.toString().padStart(5, '0'));
}

solve();
