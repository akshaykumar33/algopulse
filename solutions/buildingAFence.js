const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  function nextInt() {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    let sign = 1;
    if (raw.charCodeAt(ptr) === 45) {
      sign = -1;
      ptr++;
    }
    let val = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      val = val * 10 + (c - 48);
      ptr++;
    }
    return val * sign;
  }

  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const k = nextInt();
    const h0 = nextInt();
    let lo = h0;
    let hi = h0;
    let ok = true;
    for (let i = 1; i < n; i++) {
      const h = nextInt();
      if (!ok) continue;
      const nlo = Math.max(lo - k + 1, h);
      const nhi = Math.min(hi + k - 1, i === n - 1 ? h : h + k - 1);
      if (nlo > nhi) ok = false;
      lo = nlo;
      hi = nhi;
    }
    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
