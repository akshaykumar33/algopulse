const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const MOD = 998244353;
  const MODN = 998244353n;
  const n = readInt();
  const pref = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    pref[i] = pref[i - 1] ^ readInt();
  }
  let ans = 0n;
  for (let b = 0; b < 30; b++) {
    let cnt0 = 1;
    let sum0 = 0;
    let cnt1 = 0;
    let sum1 = 0;
    let cur = 0;
    for (let r = 1; r <= n; r++) {
      if ((pref[r] >>> b) & 1) {
        let c = (r * cnt0 - sum0) % MOD;
        if (c < 0) c += MOD;
        cur += c;
        if (cur >= MOD) cur -= MOD;
        cnt1++;
        sum1 += r;
        if (sum1 >= MOD) sum1 -= MOD;
      } else {
        let c = (r * cnt1 - sum1) % MOD;
        if (c < 0) c += MOD;
        cur += c;
        if (cur >= MOD) cur -= MOD;
        cnt0++;
        sum0 += r;
        if (sum0 >= MOD) sum0 -= MOD;
      }
    }
    ans = (ans + BigInt(cur) * (1n << BigInt(b))) % MODN;
  }
  print(ans.toString());
}

solve();
printAll();
