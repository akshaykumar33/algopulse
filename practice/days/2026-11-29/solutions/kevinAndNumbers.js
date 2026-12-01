const fs = require('fs');
const data = fs.readFileSync(0);
let pos = 0;
const nextInt = () => {
  while (pos < data.length && data[pos] <= 32) pos++;
  let x = 0;
  while (pos < data.length && data[pos] > 32) x = x * 10 + (data[pos++] - 48);
  return x;
};

function solve() {
  if (!data.length) return;
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt(), m = nextInt();
    const freq = new Map();
    let sumA = 0, sumB = 0;
    for (let i = 0; i < n; i++) {
      const x = nextInt();
      sumA += x;
      freq.set(x, (freq.get(x) || 0) + 1);
    }
    const q = [];
    for (let i = 0; i < m; i++) {
      const x = nextInt();
      sumB += x;
      q.push(x);
    }
    if (sumA !== sumB) { out.push('No'); continue; }
    q.sort((x, y) => y - x);
    let splits = n - m;
    let ok = true;
    const h = [];
    let qi = 0;
    const pushH = (v) => {
      h.push(v);
      let i = h.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (h[p] >= h[i]) break;
        const t = h[p]; h[p] = h[i]; h[i] = t;
        i = p;
      }
    };
    const popH = () => {
      const top = h[0];
      const last = h.pop();
      if (h.length) {
        h[0] = last;
        let i = 0, len = h.length;
        while (true) {
          let mx = i, l = i * 2 + 1, r = l + 1;
          if (l < len && h[l] > h[mx]) mx = l;
          if (r < len && h[r] > h[mx]) mx = r;
          if (mx === i) break;
          const t = h[i]; h[i] = h[mx]; h[mx] = t;
          i = mx;
        }
      }
      return top;
    };
    while (qi < m || h.length) {
      let x;
      if (h.length === 0 || (qi < m && q[qi] >= h[0])) x = q[qi++];
      else x = popH();
      const c = freq.get(x);
      if (c > 0) {
        freq.set(x, c - 1);
      } else if (x === 1 || splits === 0) {
        ok = false;
        break;
      } else {
        splits--;
        const lo = x >> 1;
        pushH(x - lo);
        pushH(lo);
      }
    }
    out.push(ok && splits === 0 ? 'Yes' : 'No');
  }
  console.log(out.join('\n'));
}

solve();
