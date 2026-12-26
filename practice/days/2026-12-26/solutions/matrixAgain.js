const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

const MOD = 10000007;

function solve() {
  const n = nextInt();
  const m = nextInt();
  const colSum = new Int32Array(m);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      colSum[j] += nextInt();
    }
  }
  let ans = 1;
  for (let j = 0; j < m; j++) {
    const s = ((colSum[j] % MOD) + MOD) % MOD;
    ans = (ans * s) % MOD;
  }
  console.log(ans);
}

solve();
