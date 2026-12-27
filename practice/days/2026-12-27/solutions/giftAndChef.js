const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const readStr = () => tokens[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const s = readStr();
    const f = readStr();
    const n = s.length;
    const m = f.length;
    if (m > n) {
      print(0);
      continue;
    }
    const pi = new Int32Array(m);
    for (let i = 1, j = 0; i < m; i++) {
      while (j > 0 && f.charCodeAt(i) !== f.charCodeAt(j)) j = pi[j - 1];
      if (f.charCodeAt(i) === f.charCodeAt(j)) j++;
      pi[i] = j;
    }
    const dp = new Int32Array(n + 1);
    dp[0] = 1;
    let j = 0;
    for (let i = 0; i < n; i++) {
      const ch = s.charCodeAt(i);
      while (j > 0 && ch !== f.charCodeAt(j)) j = pi[j - 1];
      if (ch === f.charCodeAt(j)) j++;
      let val = dp[i];
      if (j === m) {
        val += dp[i + 1 - m];
        if (val >= MOD) val -= MOD;
        j = pi[j - 1];
      }
      dp[i + 1] = val;
    }
    let ans = dp[n] - 1;
    if (ans < 0) ans += MOD;
    print(ans);
  }
}

solve();
printAll();
