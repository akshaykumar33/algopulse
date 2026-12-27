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
    const m = readInt();
    const k = readInt();
    const g = new Array(n + 1);
    for (let i = 1; i <= n; i++) g[i] = readInt();
    const segs = Array.from({ length: n + 1 }, () => []);
    for (let i = 0; i < m; i++) {
      const u = readInt();
      const v = readInt();
      const d = readInt();
      segs[u].push([v, d]);
    }
    const dp = new Array(n + 1);
    dp[0] = [0];
    for (let i = 1; i <= n; i++) {
      const cand = [];
      const prev = dp[i - 1];
      for (let idx = 0; idx < prev.length; idx++) {
        cand.push(prev[idx]);
      }
      let cur = 0;
      for (let j = i; j >= 1; j--) {
        cur += g[j];
        const list = segs[j];
        for (let s = 0; s < list.length; s++) {
          if (list[s][0] <= i) cur += list[s][1];
        }
        const base = j >= 2 ? dp[j - 2] : dp[0];
        for (let idx = 0; idx < base.length; idx++) {
          cand.push(base[idx] + cur);
        }
      }
      cand.sort((a, b) => b - a);
      dp[i] = cand.length > k ? cand.slice(0, k) : cand;
    }
    print(dp[n].join(' '));
  }
}

solve();
printAll();
