const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8');
let idx = 0;
const len = data.length;

function readInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let neg = false;
  if (idx < len && data.charCodeAt(idx) === 45) {
    neg = true;
    idx++;
  }
  let val = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c < 48 || c > 57) break;
    val = val * 10 + (c - 48);
    idx++;
  }
  return neg ? -val : val;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const b = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) b[i] = readInt();
    const head = new Int32Array(n + 1);
    head.fill(-1);
    const to = new Int32Array(m);
    const wt = new Int32Array(m);
    const next = new Int32Array(m);
    let maxW = 0;
    for (let i = 0; i < m; i++) {
      const s = readInt();
      const v = readInt();
      const w = readInt();
      to[i] = v;
      wt[i] = w;
      next[i] = head[s];
      head[s] = i;
      if (w > maxW) maxW = w;
    }

    const dp = new Int32Array(n + 1);
    function can(cap) {
      dp.fill(-1);
      dp[1] = b[1] < cap ? b[1] : cap;
      for (let u = 1; u <= n; u++) {
        const cur = dp[u];
        if (cur === -1) continue;
        for (let e = head[u]; e !== -1; e = next[e]) {
          if (wt[e] <= cur) {
            const v = to[e];
            let nv = cur + b[v];
            if (nv > cap) nv = cap;
            if (nv > dp[v]) dp[v] = nv;
          }
        }
      }
      return dp[n] !== -1;
    }

    if (m === 0 || !can(maxW)) {
      print(-1);
      continue;
    }
    let lo = 0;
    let hi = maxW;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (can(mid)) hi = mid;
      else lo = mid + 1;
    }
    print(lo);
  }
}

solve();
printAll();
