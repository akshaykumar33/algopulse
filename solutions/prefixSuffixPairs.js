const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const MOD = 1000000007;

function solve() {
  const n = Number(tokens[idx++]);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(tokens[idx++]);

  const prefL = new Int32Array(n);
  const pMap = new Map();
  let pDist = 0;
  for (let i = 0; i < n; i++) {
    const v = a[i];
    const c = (pMap.get(v) || 0) + 1;
    if (c === 1) pDist++;
    pMap.set(v, c);
    prefL[i] = c - (pDist >> 1);
  }

  const sufR = new Int32Array(n);
  const sMap = new Map();
  let sDist = 0;
  for (let i = n - 1; i >= 0; i--) {
    const v = a[i];
    const c = (sMap.get(v) || 0) + 1;
    if (c === 1) sDist++;
    sMap.set(v, c);
    sufR[i] = (sDist >> 1) - c;
  }

  const offset = n + 2;
  const maxB = 2 * n + 5;
  const bit = new Int32Array(maxB + 1);
  const add = (pos, delta) => {
    for (let i = pos; i <= maxB; i += i & -i) bit[i] += delta;
  };
  const sum = (pos) => {
    let res = 0;
    for (let i = pos; i > 0; i -= i & -i) res += bit[i];
    return res;
  };

  let ans = 0;
  for (let j = 0; j < n; j++) {
    ans += sum(sufR[j] + offset);
    if (ans >= MOD) ans %= MOD;
    add(prefL[j] + offset, 1);
  }
  console.log(ans % MOD);
}

solve();
