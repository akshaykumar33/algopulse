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
    const n = nextInt();
    let cur = 0;
    for (let i = 0; i < n; i++) {
      const x = nextInt();
      const l = nextInt();
      const f = nextInt();
      if (cur <= x) {
        cur = x + l;
      } else {
        const k = Math.floor((cur - x + f - 1) / f);
        cur = x + k * f + l;
      }
    }
    out.push(cur);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
