const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0, 'utf8');
  const len = buf.length;
  let pos = 0;

  function nextInt() {
    while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
    if (pos >= len) return null;
    let res = 0;
    while (pos < len && buf.charCodeAt(pos) > 32) {
      res = res * 10 + (buf.charCodeAt(pos) - 48);
      pos++;
    }
    return res;
  }

  const t = nextInt();
  if (t === null) return;
  const stamp = new Int32Array(1000005);
  const out = [];

  for (let tc = 1; tc <= t; tc++) {
    const n = nextInt();
    let cur = 0;
    let ans = 0;
    let big = null;
    for (let i = 0; i < n; i++) {
      const x = nextInt();
      if (x >= 0 && x < 1000005) {
        if (stamp[x] === tc) {
          stamp[x] = 0;
          cur--;
        } else {
          stamp[x] = tc;
          cur++;
          if (cur > ans) ans = cur;
        }
      } else {
        if (big === null) big = new Set();
        if (big.has(x)) {
          big.delete(x);
          cur--;
        } else {
          big.add(x);
          cur++;
          if (cur > ans) ans = cur;
        }
      }
    }
    out.push(ans);
  }

  console.log(out.join('\n'));
}

solve();
