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
  const nNum = nextInt();
  if (nNum === null) return;
  const q = nextInt();
  const n = BigInt(nNum);
  const half = (n * n + 1n) / 2n;
  const out = new Array(q);
  for (let i = 0; i < q; i++) {
    const x = BigInt(nextInt());
    const y = BigInt(nextInt());
    const idx = (x - 1n) * n + (y - 1n);
    const base = idx / 2n + 1n;
    out[i] = ((x + y) % 2n === 0n ? base : half + base).toString();
  }
  console.log(out.join('\n'));
}

solve();
