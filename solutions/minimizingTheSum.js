const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = readInt();
  const INF = 1e18;
  const dp = Array.from({ length: 12 }, () => new Float64Array(11));

  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const k = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();

    for (let r = 0; r < 12; r++) dp[r].fill(INF);
    dp[0][0] = 0;

    for (let i = 0; i < n; i++) {
      const curRow = dp[i % 12];
      let mn = a[i];
      const maxLen = Math.min(k + 1, n - i);
      for (let len = 1; len <= maxLen; len++) {
        const val = a[i + len - 1];
        if (val < mn) mn = val;
        const cost = len * mn;
        const ops = len - 1;
        const nextRow = dp[(i + len) % 12];
        for (let j = 0; j + ops <= k; j++) {
          if (curRow[j] === INF) continue;
          const cand = curRow[j] + cost;
          if (cand < nextRow[j + ops]) nextRow[j + ops] = cand;
        }
      }
      curRow.fill(INF);
    }

    const lastRow = dp[n % 12];
    let ans = INF;
    for (let j = 0; j <= k; j++) {
      if (lastRow[j] < ans) ans = lastRow[j];
    }
    print(ans);
  }
}

solve();
printAll();
