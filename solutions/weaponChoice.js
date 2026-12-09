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
    const h = nextInt();
    const x = nextInt();
    const y1 = nextInt();
    const y2 = nextInt();
    const k = nextInt();
    const gun = Math.floor((h + x - 1) / x);
    const h1 = Math.floor((h + y1 - 1) / y1);
    let laser;
    if (k >= h1) {
      laser = h1;
    } else {
      const rem = h - k * y1;
      laser = k + Math.floor((rem + y2 - 1) / y2);
    }
    out.push(Math.min(gun, laser));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
