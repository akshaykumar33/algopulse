const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let pos = 0;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) { v = v * 10 + (buf[pos] - 48); pos++; }
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const MAX = 500000;
  const prod = new Int32Array(MAX + 1).fill(1);
  const ov = new Uint8Array(MAX + 1);
  for (let i = 2; i <= MAX; i++) {
    for (let j = i + i; j <= MAX; j += i) {
      const p = prod[j] * i;
      if (p >= 10000) {
        ov[j] = 1;
        prod[j] = p % 10000;
      } else {
        prod[j] = p;
      }
    }
  }
  const T = nextInt();
  const out = new Array(T);
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    out[t] = ov[n] ? String(prod[n]).padStart(4, '0') : String(prod[n]);
  }
  console.log(out.join('\n'));
}

solve();
