const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

function minCost(x, y, K, H) {
  if (x >= y) return BigInt(x - y) * K;
  let cur = x;
  let cost = 0n;
  let best = 1n << 62n;
  while (cur < y) {
    const lsb = cur & -cur;
    if (cur + lsb <= y) {
      cur += lsb;
    } else {
      const cand = cost + BigInt(cur + lsb - y) * K;
      if (cand < best) best = cand;
      cur += 1;
      cost += H;
    }
  }
  if (cost < best) best = cost;
  return best;
}

function solve() {
  const T = nextInt();
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const K = BigInt(nextInt());
    const H = BigInt(nextInt());
    let prev = nextInt();
    let ans = 0n;
    for (let i = 1; i < n; i++) {
      const cur = nextInt();
      ans += minCost(prev, cur, K, H);
      prev = cur;
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
