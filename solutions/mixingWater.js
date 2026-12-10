const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;

function nextInt() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  let res = 0;
  while (pos < buf.length && buf[pos] > 32) {
    res = res * 10 + (buf[pos] - 48);
    pos++;
  }
  return res;
}

function solve() {
  if (buf.length === 0) return;
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const h = nextInt();
    const c = nextInt();
    const t = nextInt();
    if (2 * t <= h + c) {
      out.push(2);
    } else {
      const k0 = Math.floor((h - t) / (2 * t - h - c));
      const c1 = 2 * k0 + 1;
      const c2 = c1 + 2;
      const bh = BigInt(h);
      const bc = BigInt(c);
      const bt = BigInt(t);
      const bk0 = BigInt(k0);
      const bc1 = BigInt(c1);
      const bc2 = BigInt(c2);
      const d1 = (bk0 + 1n) * bh + bk0 * bc - bt * bc1;
      const d2 = bt * bc2 - ((bk0 + 2n) * bh + (bk0 + 1n) * bc);
      out.push(d1 * bc2 <= d2 * bc1 ? c1 : c2);
    }
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
