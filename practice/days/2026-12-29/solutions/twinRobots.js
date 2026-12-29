const fs = require('fs');
const buf = fs.readFileSync(0);
let idx = 0;
const len = buf.length;

function readInt() {
  while (idx < len && buf[idx] <= 32) idx++;
  let sign = 1;
  if (idx < len && buf[idx] === 45) {
    sign = -1;
    idx++;
  }
  let val = 0;
  while (idx < len && buf[idx] > 32) {
    val = val * 10 + (buf[idx] - 48);
    idx++;
  }
  return val * sign;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const n = readInt();
  const grid = new Int32Array(n * n);
  for (let i = 0; i < n * n; i++) {
    grid[i] = readInt();
  }

  const dp = new Int32Array(n);
  for (let y = 0; y < n; y++) {
    const rowOff = y * n;
    for (let b = 0; b < n; b++) {
      const w = grid[rowOff + b] + grid[b * n + (n - 1 - y)];
      if (y === 0 && b === 0) {
        dp[b] = w;
      } else if (y === 0) {
        dp[b] = dp[b - 1] + w;
      } else if (b === 0) {
        dp[b] = dp[b] + w;
      } else {
        dp[b] = (dp[b] > dp[b - 1] ? dp[b] : dp[b - 1]) + w;
      }
    }
  }

  print(dp[n - 1]);
}

solve();
printAll();
