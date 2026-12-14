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

  const MOD = 998244353;
  const t = readInt();
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();

    const st = new Int32Array(n);
    let top = 0;
    let ans = 1;
    for (let i = n - 1; i >= 0; i--) {
      const v = a[i];
      while (top > 0 && st[top - 1] <= v) top--;
      st[top++] = v;
      ans = (ans * top) % MOD;
    }
    out.push(ans);
  }

  console.log(out.join('\n'));
}

solve();
