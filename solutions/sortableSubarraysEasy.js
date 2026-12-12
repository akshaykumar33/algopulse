const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0, 'utf-8');
  let pos = 0;
  const len = buf.length;
  function readInt() {
    while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
    if (pos >= len) return 0;
    let res = 0;
    while (pos < len) {
      const c = buf.charCodeAt(pos);
      if (c <= 32) break;
      res = res * 10 + (c - 48);
      pos++;
    }
    return res;
  }

  const t = readInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    let ans = 0;
    for (let l = 0; l < n; l++) {
      let prev = -1;
      for (let r = l; r < n; r++) {
        const v = a[r];
        const lim = (v - 1) >> 1;
        if (prev + 1 <= lim) {
          prev = prev + 1;
          ans++;
        } else if (v > prev) {
          prev = v;
          ans++;
        } else {
          break;
        }
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
