const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return null;
    let res = 0;
    while (pos < len && buf[pos] > 32) {
      res = res * 10 + (buf[pos] - 48);
      pos++;
    }
    return res;
  }
  const t = nextInt();
  if (t === null) return;
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    let prev = nextInt();
    let idx = -1;
    for (let i = 1; i < n; i++) {
      const cur = nextInt();
      if (idx === -1 && Math.abs(cur - prev) >= 2) {
        idx = i;
      }
      prev = cur;
    }
    if (idx === -1) {
      out.push('NO');
    } else {
      out.push('YES\n' + idx + ' ' + (idx + 1));
    }
  }
  console.log(out.join('\n'));
}

solve();
