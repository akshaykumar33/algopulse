const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  const INF = 1e18;
  for (let t = 0; t < T; t++) {
    const [n, m] = readIntArray();
    const a = readIntArray();
    const b = readIntArray();
    const pref = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
      pref[i + 1] = pref[i] + a[i];
    }
    const dp = new Float64Array(n + 1);
    dp.fill(INF);
    dp[0] = 0;
    for (let k = 0; k < m; k++) {
      const cap = b[k];
      const cost = m - 1 - k;
      let l = 0;
      for (let i = 1; i <= n; i++) {
        while (l < i && pref[i] - pref[l] > cap) {
          l++;
        }
        if (l < i && dp[l] + cost < dp[i]) {
          dp[i] = dp[l] + cost;
        }
      }
    }
    print(dp[n] >= INF ? -1 : dp[n]);
  }
}

solve();
printAll();
