const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const t = +input[idx++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +input[idx++];
    const s = input[idx++];
    const nx = {};
    for (const d of [0, 2, 5, 6]) {
      const arr = new Int32Array(n + 2).fill(n + 1);
      for (let i = n; i >= 1; i--) arr[i] = s.charCodeAt(i - 1) - 48 === d ? i : arr[i + 1];
      nx[d] = arr;
    }
    const go = (p, d) => (p > n ? n + 1 : nx[d][p]);
    const c0 = new Float64Array(n + 2), c1 = new Float64Array(n + 2);
    for (let l = 1; l <= n; l++) {
      let p = go(l, 2);
      p = go(p + 1, 0);
      p = go(p + 1, 2);
      if (p > n) continue;
      const a = go(p + 1, 5), b = go(p + 1, 6);
      if (a > n || a >= b) continue;
      c0[l] += b - a; c0[a + 1] -= b - a;
      if (a + 1 <= b - 1) {
        c0[a + 1] += b; c0[b] -= b;
        c1[a + 1] -= 1; c1[b] += 1;
      }
    }
    const res = new Array(n);
    let k0 = 0, k1 = 0;
    for (let i = 1; i <= n; i++) {
      k0 += c0[i]; k1 += c1[i];
      res[i - 1] = i * (n - i + 1) - (k0 + k1 * i);
    }
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
