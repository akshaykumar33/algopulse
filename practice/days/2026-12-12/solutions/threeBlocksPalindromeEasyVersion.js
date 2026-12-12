const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const a = new Int32Array(n);
    const pos = Array.from({ length: 27 }, () => []);
    const stride = n + 1;
    const pref = new Int32Array(27 * stride);
    for (let i = 0; i < n; i++) {
      const v = readInt();
      a[i] = v;
      pos[v].push(i);
      for (let c = 1; c <= 26; c++) {
        pref[c * stride + i + 1] = pref[c * stride + i];
      }
      pref[v * stride + i + 1]++;
    }
    let ans = 0;
    for (let v = 1; v <= 26; v++) {
      const p = pos[v];
      const m = p.length;
      if (m > ans) ans = m;
      for (let x = 1; 2 * x <= m; x++) {
        const l = p[x - 1] + 1;
        const r = p[m - x] - 1;
        let mid = 0;
        if (l <= r) {
          for (let b = 1; b <= 26; b++) {
            const cnt = pref[b * stride + r + 1] - pref[b * stride + l];
            if (cnt > mid) mid = cnt;
          }
        }
        const tot = 2 * x + mid;
        if (tot > ans) ans = tot;
      }
    }
    print(ans);
  }
}

solve();
printAll();
