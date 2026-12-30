const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const xs = new Int32Array(n);
    const ys = new Int32Array(n);
    let maxX = 0;
    let maxY = 0;
    for (let i = 0; i < n; i++) {
      const x = readInt();
      const y = readInt();
      xs[i] = x;
      ys[i] = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
    const stride = maxY + 1;
    const dp = new Int32Array((maxX + 1) * stride);
    for (let i = 0; i < n; i++) {
      dp[xs[i] * stride + ys[i]]++;
    }
    for (let x = 1; x <= maxX; x++) {
      const row = x * stride;
      const prevRow = row - stride;
      for (let y = 1; y <= maxY; y++) {
        const up = dp[prevRow + y];
        const left = dp[row + y - 1];
        dp[row + y] += up > left ? up : left;
      }
    }
    print(dp[maxX * stride + maxY]);
  }
}

solve();
printAll();
