const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const dp = new Int32Array(7);
    const ndp = new Int32Array(7);
    const first = readInt();
    for (let v = 1; v <= 6; v++) {
      dp[v] = v === first ? 0 : 1;
    }
    for (let i = 1; i < n; i++) {
      const cur = readInt();
      for (let v = 1; v <= 6; v++) {
        let best = 1e9;
        for (let u = 1; u <= 6; u++) {
          if (u !== v && u + v !== 7) {
            if (dp[u] < best) best = dp[u];
          }
        }
        ndp[v] = best + (v === cur ? 0 : 1);
      }
      for (let v = 1; v <= 6; v++) dp[v] = ndp[v];
    }
    let ans = 1e9;
    for (let v = 1; v <= 6; v++) {
      if (dp[v] < ans) ans = dp[v];
    }
    print(ans);
  }
}

solve();
printAll();
