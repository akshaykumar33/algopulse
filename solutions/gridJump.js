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
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const a = nextInt();
    const b = nextInt();
    const p = nextInt();
    const q = nextInt();
    const r = nextInt();
    const lim = Math.min(a, b);
    let ans = Infinity;
    for (let d = 0; d <= lim; d++) {
      const cost = d * r + ((a - d + 1) >> 1) * p + ((b - d + 1) >> 1) * q;
      if (cost < ans) ans = cost;
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
