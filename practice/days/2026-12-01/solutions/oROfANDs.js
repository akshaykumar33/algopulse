const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!tokens[0]) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  const cnt = new Int32Array(31);
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const q = parseInt(tokens[ptr++], 10);
    cnt.fill(0);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const v = parseInt(tokens[ptr++], 10);
      a[i] = v;
      for (let b = 0; b < 31; b++) {
        if ((v >>> b) & 1) cnt[b]++;
      }
    }
    const calc = () => {
      let ans = 0;
      for (let b = 0; b < 31; b++) {
        if (cnt[b] > 0) ans += 1 << b;
      }
      return ans;
    };
    out.push(calc());
    for (let i = 0; i < q; i++) {
      const idx = parseInt(tokens[ptr++], 10) - 1;
      const nv = parseInt(tokens[ptr++], 10);
      const ov = a[idx];
      for (let b = 0; b < 31; b++) {
        if ((ov >>> b) & 1) cnt[b]--;
        if ((nv >>> b) & 1) cnt[b]++;
      }
      a[idx] = nv;
      out.push(calc());
    }
  }
  console.log(out.join('\n'));
}

solve();
