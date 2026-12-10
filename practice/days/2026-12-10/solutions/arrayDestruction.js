const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;

function nextInt() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < buf.length && buf[pos] > 32) {
    res = res * 10 + (buf[pos] - 48);
    pos++;
  }
  return res;
}

function solve() {
  if (buf.length === 0) return;
  const t = nextInt();
  const freq = new Int32Array(1000001);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = 2 * n;
    const a = new Int32Array(m);
    for (let i = 0; i < m; i++) {
      a[i] = nextInt();
    }
    a.sort();
    let found = false;
    for (let idx = 0; idx < m - 1; idx++) {
      for (let i = 0; i < m; i++) freq[a[i]]++;
      const initX = a[m - 1] + a[idx];
      let x = initX;
      let p = m - 1;
      const ops = [];
      let ok = true;
      for (let step = 0; step < n; step++) {
        while (p >= 0 && freq[a[p]] === 0) p--;
        const hi = a[p];
        freq[hi]--;
        const lo = x - hi;
        if (lo <= 0 || lo > 1000000 || freq[lo] === 0) {
          ok = false;
          break;
        }
        freq[lo]--;
        ops.push(hi + ' ' + lo);
        x = hi;
      }
      for (let i = 0; i < m; i++) freq[a[i]] = 0;
      if (ok) {
        out.push('YES');
        out.push(initX);
        for (let i = 0; i < ops.length; i++) out.push(ops[i]);
        found = true;
        break;
      }
    }
    if (!found) out.push('NO');
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
