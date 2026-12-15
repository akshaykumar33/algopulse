'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) {
      v = v * 10 + (buf[pos++] - 48);
    }
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    for (let i = 0; i < n; i++) b[i] = nextInt();
    const m = nextInt();
    const razors = new Int32Array(m);
    for (let i = 0; i < m; i++) razors[i] = nextInt();
    let ok = true;
    const st = [];
    const need = [];
    for (let i = 0; i < n; i++) {
      if (b[i] > a[i]) {
        ok = false;
        break;
      }
      while (st.length > 0 && st[st.length - 1] < b[i]) st.pop();
      if (b[i] < a[i]) {
        if (st.length === 0 || st[st.length - 1] !== b[i]) {
          need.push(b[i]);
          st.push(b[i]);
        }
      }
    }
    if (!ok) {
      out.push('NO');
      continue;
    }
    if (need.length > m) {
      out.push('NO');
      continue;
    }
    need.sort((x, y) => x - y);
    razors.sort();
    let rp = 0;
    for (let i = 0; i < need.length; i++) {
      const target = need[i];
      while (rp < m && razors[rp] < target) rp++;
      if (rp === m || razors[rp] !== target) {
        ok = false;
        break;
      }
      rp++;
    }
    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
