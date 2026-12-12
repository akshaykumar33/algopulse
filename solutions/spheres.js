const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

function nextInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && input.charCodeAt(pos) > 32) {
    res = res * 10 + (input.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const MOD = 1000000007;

function mulMod(a, b) {
  return (((a >>> 15) * b) % MOD * 32768 + (a & 32767) * b) % MOD;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const n = nextInt();
  const m = nextInt();
  const c = nextInt();
  const cntU = new Int32Array(c + 1);
  const cntL = new Int32Array(c + 1);
  for (let i = 0; i < n; i++) cntU[nextInt()]++;
  for (let i = 0; i < m; i++) cntL[nextInt()]++;
  const dp = new Int32Array(c + 2);
  dp[0] = 1;
  for (let r = 1; r <= c; r++) {
    const w = (cntU[r] * cntL[r]) % MOD;
    if (w > 0) {
      const lim = r < c + 1 ? r : c + 1;
      for (let k = lim; k >= 1; k--) {
        dp[k] = (dp[k] + mulMod(dp[k - 1], w)) % MOD;
      }
    }
  }
  const res = new Array(c);
  for (let x = 1; x <= c; x++) {
    res[x - 1] = dp[x + 1];
  }
  print(res.join(' '));
}

solve();
printAll();
