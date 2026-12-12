const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const MOD = 1000000007n;
  const modPow = (base, exp) => {
    let res = 1n;
    let b = base % MOD;
    let e = exp;
    while (e > 0n) {
      if (e & 1n) res = (res * b) % MOD;
      b = (b * b) % MOD;
      e >>= 1n;
    }
    return res;
  };
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const k = readInt();
    if (k === 0) {
      print(1);
      continue;
    }
    const p2nm1 = modPow(2n, BigInt(n - 1));
    if ((n & 1) === 1) {
      const tie = (p2nm1 + 1n) % MOD;
      print(modPow(tie, BigInt(k)).toString());
    } else {
      const tie = (p2nm1 - 1n + MOD) % MOD;
      const p2n = (p2nm1 * 2n) % MOD;
      const tieK = modPow(tie, BigInt(k));
      const p2nK = modPow(p2n, BigInt(k));
      const denom = (p2n - tie + MOD) % MOD;
      let win = 0n;
      if (denom === 0n) {
        win = (BigInt(k) * modPow(tie, BigInt(k - 1))) % MOD;
      } else {
        win = ((p2nK - tieK + MOD) % MOD * modPow(denom, MOD - 2n)) % MOD;
      }
      print(((tieK + win) % MOD).toString());
    }
  }
}

solve();
printAll();
