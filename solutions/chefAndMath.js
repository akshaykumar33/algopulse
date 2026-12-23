'use strict';

const fs = require('fs');

const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const MOD = 1000000007;
const f = [1, 2];
while (f[f.length - 1] + f[f.length - 2] <= 1000000000) {
  f.push(f[f.length - 1] + f[f.length - 2]);
}

function dfs(idx, remX, remK) {
  if (remK === 0) return remX === 0 ? 1 : 0;
  if (remX < remK || idx < 0) return 0;
  if (remK * f[idx] < remX) return 0;
  let res = dfs(idx - 1, remX, remK);
  if (remX >= f[idx]) {
    res += dfs(idx, remX - f[idx], remK - 1);
    if (res >= MOD) res -= MOD;
  }
  return res;
}

function solve() {
  const q = parseInt(data[ptr++], 10);
  const out = [];
  for (let i = 0; i < q; i++) {
    const x = parseInt(data[ptr++], 10);
    const k = parseInt(data[ptr++], 10);
    let hi = f.length - 1;
    while (hi >= 0 && f[hi] > x) hi--;
    out.push(dfs(hi, x, k));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
