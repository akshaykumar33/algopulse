const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAX_N = 40000;
const MOD = 1000000007;

function isPal(x) {
  let orig = x;
  let rev = 0;
  while (x > 0) {
    rev = rev * 10 + (x % 10);
    x = (x / 10) | 0;
  }
  return orig === rev;
}

function solve() {
  const dp = new Int32Array(MAX_N + 1);
  dp[0] = 1;
  for (let p = 1; p <= MAX_N; p++) {
    if (!isPal(p)) continue;
    for (let s = p; s <= MAX_N; s++) {
      let val = dp[s] + dp[s - p];
      if (val >= MOD) val -= MOD;
      dp[s] = val;
    }
  }
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    print(dp[n]);
  }
}

solve();
printAll();
