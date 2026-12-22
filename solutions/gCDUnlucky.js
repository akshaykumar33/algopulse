const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

function gcdBig(a, b) {
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  if (!data[0]) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const p = new Array(n);
    const s = new Array(n);
    for (let i = 0; i < n; i++) p[i] = BigInt(data[ptr++]);
    for (let i = 0; i < n; i++) s[i] = BigInt(data[ptr++]);
    let ok = p[n - 1] === s[0];
    if (ok) {
      for (let i = 1; i < n; i++) {
        if (p[i - 1] % p[i] !== 0n) {
          ok = false;
          break;
        }
      }
    }
    if (ok) {
      for (let i = 0; i < n - 1; i++) {
        if (s[i + 1] % s[i] !== 0n) {
          ok = false;
          break;
        }
      }
    }
    if (ok) {
      const a = new Array(n);
      for (let i = 0; i < n; i++) {
        const g = gcdBig(p[i], s[i]);
        a[i] = (p[i] / g) * s[i];
      }
      let cur = 0n;
      for (let i = 0; i < n; i++) {
        cur = gcdBig(cur, a[i]);
        if (cur !== p[i]) {
          ok = false;
          break;
        }
      }
      if (ok) {
        cur = 0n;
        for (let i = n - 1; i >= 0; i--) {
          cur = gcdBig(cur, a[i]);
          if (cur !== s[i]) {
            ok = false;
            break;
          }
        }
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
