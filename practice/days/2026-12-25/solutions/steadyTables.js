const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000000;

function mulMod(a, b) {
  const hi = a >>> 15;
  const lo = a & 32767;
  let r = (hi * b) % MOD;
  r = (r * 32768 + lo * b) % MOD;
  return r;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();

    const ways = new Int32Array(m + 1);
    const comb = new Int32Array(m);
    comb[0] = 1;
    ways[0] = 1;
    const lim = 2 * m - 1;
    for (let i = 1; i <= lim; i++) {
      const top = i < m - 1 ? i : m - 1;
      for (let j = top; j >= 1; j--) {
        let v = comb[j] + comb[j - 1];
        if (v >= MOD) v -= MOD;
        comb[j] = v;
      }
      if (i >= m - 1) {
        ways[i - (m - 1)] = comb[m - 1];
      }
    }

    const dp = new Int32Array(m + 1);
    dp[0] = ways[0];
    for (let s = 1; s <= m; s++) {
      let v = dp[s - 1] + ways[s];
      if (v >= MOD) v -= MOD;
      dp[s] = v;
    }

    for (let i = 2; i <= n; i++) {
      dp[0] = mulMod(dp[0], ways[0]);
      for (let s = 1; s <= m; s++) {
        let v = dp[s - 1] + mulMod(dp[s], ways[s]);
        if (v >= MOD) v -= MOD;
        dp[s] = v;
      }
    }

    print(dp[m]);
  }
}

solve();
printAll();
