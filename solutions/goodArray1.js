const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const arr = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) arr[i] = nextInt();
    const stride = n + 2;
    const isGood = new Uint8Array(stride * stride);
    const freq = new Int32Array(n + 1);
    for (let l = 1; l <= n; l++) {
      freq.fill(0);
      let ones = 0;
      for (let r = l; r <= n; r++) {
        const v = arr[r];
        const f = freq[v];
        if (f === 0) ones++;
        else if (f === 1) ones--;
        freq[v] = f + 1;
        if (ones > 0) isGood[l * stride + r] = 1;
      }
    }
    const isBeau = new Uint8Array(stride * stride);
    for (let i = 1; i <= n; i++) isBeau[i * stride + i] = 1;
    for (let d = 2; d <= n; d++) {
      for (let l = 1; l + d - 1 <= n; l++) {
        const r = l + d - 1;
        if (isGood[l * stride + r] && isBeau[(l + 1) * stride + r] && isBeau[l * stride + (r - 1)]) {
          isBeau[l * stride + r] = 1;
        }
      }
    }
    const dp = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      let best = dp[i - 1] + 1;
      for (let l = i; l >= 1; l--) {
        if (!isBeau[l * stride + i]) break;
        const cand = l === 1 ? 0 : dp[l - 2] + 1;
        if (cand < best) best = cand;
      }
      dp[i] = best;
    }
    print(dp[n]);
  }
}

solve();
printAll();
