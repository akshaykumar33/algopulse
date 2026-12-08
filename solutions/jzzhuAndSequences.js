const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (!toks[0]) return;
  const MOD = 1000000007;
  const x = parseInt(toks[0], 10);
  const y = parseInt(toks[1], 10);
  const n = parseInt(toks[2], 10);
  const seq = [x, y, y - x, -x, -y, x - y];
  const v = seq[(n - 1) % 6];
  console.log(((v % MOD) + MOD) % MOD);
}

solve();
