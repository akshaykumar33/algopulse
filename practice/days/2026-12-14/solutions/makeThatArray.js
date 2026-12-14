const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  const readInt = () => {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    if (ptr >= len) return 0;
    let res = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      res = res * 10 + (c - 48);
      ptr++;
    }
    return res;
  };

  while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
  if (ptr >= len) return;

  const t = readInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    let ans = 0n;
    let chunk = 0;
    for (let i = 0; i < n; i++) {
      const b = readInt();
      chunk += (i + 1) * (b - a[i]);
      if ((i & 1023) === 1023) {
        ans += BigInt(chunk);
        chunk = 0;
      }
    }
    if (chunk !== 0) ans += BigInt(chunk);
    out.push(ans.toString());
  }

  console.log(out.join('\n'));
}

solve();
