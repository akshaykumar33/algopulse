const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function nextInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = nextInt();
  const pref = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    pref[i + 1] = pref[i] + nextInt();
  }

  const dp = Array.from({ length: n }, () => new Int32Array(n));
  for (let d = 2; d <= n; d++) {
    for (let l = 0; l + d - 1 < n; l++) {
      const r = l + d - 1;
      let best = 1e9;
      for (let k = l; k < r; k++) {
        const c1 = (pref[k + 1] - pref[l]) % 100;
        const c2 = (pref[r + 1] - pref[k + 1]) % 100;
        const cost = dp[l][k] + dp[k + 1][r] + c1 * c2;
        if (cost < best) best = cost;
      }
      dp[l][r] = best;
    }
  }

  print(dp[0][n - 1]);
}

solve();
printAll();
