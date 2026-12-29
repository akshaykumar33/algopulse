const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353n;
const MAXN = 300005;
const fact = new BigInt64Array(MAXN);
fact[0] = 1n;
for (let i = 1; i < MAXN; i++) {
  fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray();
    if (n === 1) {
      print(1);
      continue;
    }
    const freq = new Map();
    for (let i = 0; i < n; i++) {
      const v = a[i];
      freq.set(v, (freq.get(v) || 0) + 1);
    }
    let eq = 0n;
    for (const c of freq.values()) {
      const bc = BigInt(c);
      eq += bc * bc;
    }
    const bn = BigInt(n);
    const diff = (bn * bn - eq) % MOD;
    const ans = (fact[n] + fact[n - 1] * diff) % MOD;
    print(ans.toString());
  }
}

solve();
printAll();
