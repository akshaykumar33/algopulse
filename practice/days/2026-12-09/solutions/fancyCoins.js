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
    const m = nextInt();
    const k = nextInt();
    const a1 = nextInt();
    const ak = nextInt();
    const rem = m > a1 ? m - a1 : 0;
    const maxK = Math.floor(m / k);
    const needK = Math.floor((rem + k - 1) / k);
    const xk = needK < maxK ? needK : maxK;
    const x1 = m - k * xk;
    const fancy1 = x1 > a1 ? x1 - a1 : 0;
    const fancyK = xk > ak ? xk - ak : 0;
    out.push(fancy1 + fancyK);
  }
  console.log(out.join('\n'));
}

solve();
