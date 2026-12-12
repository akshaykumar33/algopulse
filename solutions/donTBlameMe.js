const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const MOD = 1000000007;
  const MAXN = 200000;
  const pow2 = new Int32Array(MAXN + 1);
  pow2[0] = 1;
  for (let i = 1; i <= MAXN; i++) {
    pow2[i] = (pow2[i - 1] * 2) % MOD;
  }
  const pop = new Int32Array(64);
  for (let i = 1; i < 64; i++) {
    pop[i] = pop[i >> 1] + (i & 1);
  }
  const f = new Int32Array(64);

  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const k = readInt();
    f.fill(0);
    for (let i = 0; i < n; i++) {
      f[readInt()]++;
    }
    for (let b = 0; b < 6; b++) {
      const bit = 1 << b;
      for (let m = 0; m < 64; m++) {
        if ((m & bit) === 0) {
          f[m] += f[m | bit];
        }
      }
    }
    for (let m = 0; m < 64; m++) {
      let v = pow2[f[m]] - 1;
      if (v < 0) v += MOD;
      f[m] = v;
    }
    for (let b = 0; b < 6; b++) {
      const bit = 1 << b;
      for (let m = 0; m < 64; m++) {
        if ((m & bit) === 0) {
          f[m] -= f[m | bit];
          if (f[m] < 0) f[m] += MOD;
        }
      }
    }
    let ans = 0;
    for (let m = 0; m < 64; m++) {
      if (pop[m] === k) {
        ans += f[m];
        if (ans >= MOD) ans -= MOD;
      }
    }
    print(ans);
  }
}

solve();
printAll();
