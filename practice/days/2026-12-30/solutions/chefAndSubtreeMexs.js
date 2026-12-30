const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;
function nextInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let val = 0;
  while (ptr < len && buf[ptr] > 32) {
    val = val * 10 + (buf[ptr++] - 48);
  }
  return val;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const par = new Int32Array(n + 1);
    for (let i = 2; i <= n; i++) {
      par[i] = nextInt();
    }
    const sz = new Int32Array(n + 1);
    const maxChildDp = new Float64Array(n + 1);
    const dp = new Float64Array(n + 1);
    for (let i = n; i >= 1; i--) {
      sz[i] += 1;
      dp[i] = sz[i] + maxChildDp[i];
      const p = par[i];
      if (p > 0) {
        sz[p] += sz[i];
        if (dp[i] > maxChildDp[p]) {
          maxChildDp[p] = dp[i];
        }
      }
    }
    print(dp[1]);
  }
}

solve();
printAll();
