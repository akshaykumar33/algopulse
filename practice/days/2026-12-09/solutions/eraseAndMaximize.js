const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0, 'utf8');
  const len = buf.length;
  let pos = 0;

  function nextInt() {
    while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
    if (pos >= len) return null;
    let sign = 1;
    if (buf.charCodeAt(pos) === 45) {
      sign = -1;
      pos++;
    }
    let res = 0;
    while (pos < len && buf.charCodeAt(pos) > 32) {
      res = res * 10 + (buf.charCodeAt(pos) - 48);
      pos++;
    }
    return res * sign;
  }

  const t = nextInt();
  if (t === null) return;
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const s = nextInt();
    const ans = s <= 5 * n ? 6 * n : 11 * n - s;
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
