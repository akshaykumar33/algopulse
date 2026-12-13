const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const k = parseInt(tokens[ptr++], 10);
  const s = parseInt(tokens[ptr++], 10);
  const t = parseInt(tokens[ptr++], 10);
  const c = new Int32Array(n);
  const v = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    c[i] = parseInt(tokens[ptr++], 10);
    v[i] = parseInt(tokens[ptr++], 10);
  }
  const g = new Int32Array(k);
  for (let i = 0; i < k; i++) {
    g[i] = parseInt(tokens[ptr++], 10);
  }
  g.sort();
  const segs = new Int32Array(k + 1);
  let prev = 0;
  let maxSeg = 0;
  for (let i = 0; i < k; i++) {
    const d = g[i] - prev;
    segs[i] = d;
    if (d > maxSeg) maxSeg = d;
    prev = g[i];
  }
  segs[k] = s - prev;
  if (segs[k] > maxSeg) maxSeg = segs[k];

  if (s > t) {
    console.log(-1);
    return;
  }

  let lo = maxSeg;
  let hi = 2000000000;
  let req = -1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    let totalTime = 0;
    for (let i = 0; i <= k; i++) {
      const d = segs[i];
      const fast = 3 * d - mid;
      totalTime += fast > d ? fast : d;
      if (totalTime > t) break;
    }
    if (totalTime <= t) {
      req = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }

  if (req === -1) {
    console.log(-1);
    return;
  }

  let ans = -1;
  for (let i = 0; i < n; i++) {
    if (v[i] >= req) {
      if (ans === -1 || c[i] < ans) ans = c[i];
    }
  }
  console.log(ans);
}

solve();
