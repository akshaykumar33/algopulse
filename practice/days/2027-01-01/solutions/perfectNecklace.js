const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let neg = false;
  if (idx < len && data.charCodeAt(idx) === 45) {
    neg = true;
    idx++;
  }
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return neg ? -num : num;
}

const INF = 2e9;
const W = 401;
const OFF = 200;

function solve() {
  const cost = [nextInt(), nextInt(), nextInt(), nextInt(), nextInt()];
  const dp = new Int32Array(101 * W);
  dp.fill(INF);
  dp[OFF] = 0;
  for (let x = 0; x < 100; x++) {
    const row = x * W;
    const nrow = (x + 1) * W;
    const lo = OFF - 2 * x;
    const hi = OFF + 2 * x;
    for (let y = lo; y <= hi; y++) {
      const cur = dp[row + y];
      if (cur >= INF) continue;
      for (let b = 0; b < 5; b++) {
        const ny = y + (b - 2);
        const val = cur + cost[b];
        if (val < dp[nrow + ny]) dp[nrow + ny] = val;
      }
    }
  }
  const q = nextInt();
  const out = new Array(q);
  for (let i = 0; i < q; i++) {
    const x = nextInt();
    const y = nextInt();
    if (y < -2 * x || y > 2 * x) {
      out[i] = -1;
    } else {
      const v = dp[x * W + y + OFF];
      out[i] = v >= INF ? -1 : v;
    }
  }
  console.log(out.join('\n'));
}

solve();
