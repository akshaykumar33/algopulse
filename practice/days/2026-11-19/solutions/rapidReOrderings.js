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
    const n = nextInt();
    const b = new Int32Array(2 * n);
    for (let i = 0; i < 2 * n; i++) b[i] = nextInt();
    b.sort();
    const a = [];
    for (let i = 0; i < 2 * n; i++) {
      if (i === 0 || b[i] !== b[i - 1]) a.push(b[i]);
    }
    if (a.length !== n) {
      out.push('-1');
      continue;
    }
    const c = new Int32Array(2 * n);
    let ptr = 0;
    for (let k = 0; k < n; k++) c[ptr++] = a[k >> 1];
    for (let k = 0; k < n; k++) c[ptr++] = a[k + ((n - 1 - k) >> 1)];
    c.sort();
    let ok = true;
    for (let i = 0; i < 2 * n; i++) {
      if (c[i] !== b[i]) { ok = false; break; }
    }
    out.push(ok ? a.join(' ') : '-1');
  }
  console.log(out.join('\n'));
}

solve();
