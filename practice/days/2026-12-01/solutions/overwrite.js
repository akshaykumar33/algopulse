const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!tokens[0]) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const a = new Int32Array(n);
    const b = new Int32Array(m);
    for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);
    for (let i = 0; i < m; i++) b[i] = parseInt(tokens[ptr++], 10);
    let minIdx = 0;
    for (let i = 1; i < m; i++) {
      if (b[i] < b[minIdx]) minIdx = i;
    }
    const bMin = b[minIdx];
    if (m === 1) {
      for (let i = 0; i < n; i++) {
        if (a[i] > bMin) a[i] = bMin;
      }
    } else {
      const bs = new Int32Array(m);
      for (let i = 0; i < m; i++) bs[i] = b[(minIdx + i) % m];
      let p = -1;
      for (let i = 0; i <= n - m; i++) {
        if (a[i] > bMin) {
          p = i;
          break;
        }
      }
      if (p !== -1) {
        for (let i = p; i <= n - m; i++) a[i] = bMin;
        for (let i = 1; i < m; i++) a[n - m + i] = bs[i];
      } else if (a[n - m] === bMin) {
        let better = false;
        for (let i = 1; i < m; i++) {
          if (bs[i] !== a[n - m + i]) {
            better = bs[i] < a[n - m + i];
            break;
          }
        }
        if (better) {
          for (let i = 0; i < m; i++) a[n - m + i] = bs[i];
        }
      }
    }
    const res = new Array(n);
    for (let i = 0; i < n; i++) res[i] = a[i];
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
