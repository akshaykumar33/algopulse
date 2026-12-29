const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const hasNext = () => ptr < tokens.length;
const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => {
  if (output.length) console.log(output.join('\n'));
};

function solve() {
  while (hasNext()) {
    const n = readInt();
    const arr = new Int32Array(n);
    const pref = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      arr[i] = readInt();
      pref[i + 1] = pref[i] + arr[i];
    }

    const dp = new Int32Array(n * n);
    for (let len = 2; len <= n; len++) {
      for (let i = 0; i + len <= n; i++) {
        const j = i + len - 1;
        let best = 2147483647;
        for (let k = i; k < j; k++) {
          const leftColor = (pref[k + 1] - pref[i]) % 100;
          const rightColor = (pref[j + 1] - pref[k + 1]) % 100;
          const cost = dp[i * n + k] + dp[(k + 1) * n + j] + leftColor * rightColor;
          if (cost < best) best = cost;
        }
        dp[i * n + j] = best;
      }
    }

    print(dp[n - 1]);
  }
}

solve();
printAll();
