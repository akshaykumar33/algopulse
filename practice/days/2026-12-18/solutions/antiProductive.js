const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
function nextInt() {
  while (buf[pos] < 48) pos++;
  let v = 0;
  while (pos < buf.length && buf[pos] >= 48) v = v * 10 + buf[pos++] - 48;
  return v;
}

function solve() {
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt(), l = nextInt();
    const a = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    a.sort();
    const M = a[n - 1], m = n - 1;
    const pre = new Float64Array(m + 1);
    for (let i = 0; i < m; i++) pre[i + 1] = pre[i] + a[i];
    const above = (y) => {
      let lo = 0, hi = m;
      while (lo < hi) { const c = (lo + hi) >> 1; if (a[c] > y) hi = c; else lo = c + 1; }
      return pre[m] - pre[lo] - (m - lo) * y;
    };
    let ans = pre[m];
    const L = l - 1;
    for (let y = 1; y <= L; ) {
      const c = Math.floor(L / y);
      const y2 = Math.floor(L / c);
      const yy = Math.min(y2, c);
      if (yy < y) break;
      const cost = above(yy) + Math.max(0, M - c);
      if (cost < ans) ans = cost;
      y = y2 + 1;
      if (y2 >= M) break;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
