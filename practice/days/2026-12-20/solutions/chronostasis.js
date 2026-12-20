const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function findNext(next, x) {
  let r = x;
  while (next[r] !== r) r = next[r];
  let cur = x;
  while (next[cur] !== r) {
    const nxt = next[cur];
    next[cur] = r;
    cur = nxt;
  }
  return r;
}

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = Number(data[ptr++]);
    const b = new Int32Array(n);
    let total = 0;
    for (let i = 0; i < n; i++) {
      const v = Number(data[ptr++]);
      b[i] = v;
      total += v;
    }
    if (total < 1) {
      out.push('-1');
      continue;
    }
    b.sort();
    const next = new Int32Array(n + 1);
    for (let i = 0; i <= n; i++) next[i] = i;
    const ans = new Array(n);
    let cur = 0;
    for (let i = 0; i < n; i++) {
      const need = 1 - cur;
      let lo = 0;
      let hi = n;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (b[mid] >= need) hi = mid;
        else lo = mid + 1;
      }
      const j = findNext(next, lo);
      next[j] = findNext(next, j + 1);
      cur += b[j];
      ans[i] = cur;
    }
    out.push(ans.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
