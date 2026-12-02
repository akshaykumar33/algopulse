const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

const readInt = () => {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = input.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
};

const readIntArray = (n) => {
  const arr = new Int32Array(n);
  for (let i = 0; i < n; i++) arr[i] = readInt();
  return arr;
};

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  const cnt = new Int32Array(101);
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const f = readIntArray(n);
    const dp = new Int32Array(n + 1);
    dp.fill(1e9);
    dp[0] = 0;
    for (let i = 1; i <= n; i++) {
      cnt.fill(0);
      let args = 0;
      for (let j = i - 1; j >= 0; j--) {
        const fam = f[j];
        cnt[fam]++;
        if (cnt[fam] === 2) args += 2;
        else if (cnt[fam] > 2) args += 1;
        const cost = dp[j] + k + args;
        if (cost < dp[i]) dp[i] = cost;
      }
    }
    print(dp[n]);
  }
}

solve();
printAll();
