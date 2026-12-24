const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

function solve() {
  const n = nextInt();
  const m = nextInt();

  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(n);
  const nxt = new Int32Array(n);
  let eCnt = 0;
  for (let i = 0; i < n - 1; i++) {
    const a = nextInt();
    const b = nextInt();
    to[eCnt] = a;
    nxt[eCnt] = head[b];
    head[b] = eCnt++;
  }

  const tHead = new Int32Array(n + 1).fill(-1);
  const tK = new Int32Array(m);
  const tW = new Int32Array(m);
  const tNxt = new Int32Array(m);
  for (let i = 0; i < m; i++) {
    const v = nextInt();
    tK[i] = nextInt();
    tW[i] = nextInt();
    tNxt[i] = tHead[v];
    tHead[v] = i;
  }

  let size = 1;
  while (size <= n) size <<= 1;
  const INF = 1e18;
  const seg = new Float64Array(size << 1).fill(INF);

  function segSet(pos, val) {
    let idx = pos + size;
    seg[idx] = val;
    for (idx >>= 1; idx >= 1; idx >>= 1) {
      const a = seg[idx << 1];
      const b = seg[(idx << 1) | 1];
      seg[idx] = a < b ? a : b;
    }
  }

  function segMin(l, r) {
    let res = INF;
    l += size;
    r += size;
    while (l <= r) {
      if (l & 1) {
        if (seg[l] < res) res = seg[l];
        l++;
      }
      if (!(r & 1)) {
        if (seg[r] < res) res = seg[r];
        r--;
      }
      l >>= 1;
      r >>= 1;
    }
    return res;
  }

  const dp = new Float64Array(n + 1);
  const stNode = new Int32Array(n + 1);
  const stDepth = new Int32Array(n + 1);
  let top = 0;
  stNode[top] = 1;
  stDepth[top] = 0;
  top++;

  while (top > 0) {
    top--;
    const u = stNode[top];
    const d = stDepth[top];
    if (u === 1) {
      dp[u] = 0;
    } else {
      let best = INF;
      for (let ti = tHead[u]; ti !== -1; ti = tNxt[ti]) {
        const l = d - tK[ti] > 0 ? d - tK[ti] : 0;
        const val = segMin(l, d - 1) + tW[ti];
        if (val < best) best = val;
      }
      dp[u] = best;
    }
    segSet(d, dp[u]);
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      stNode[top] = to[e];
      stDepth[top] = d + 1;
      top++;
    }
  }

  const q = nextInt();
  const out = new Array(q);
  for (let i = 0; i < q; i++) {
    out[i] = dp[nextInt()];
  }
  console.log(out.join('\n'));
}

solve();
