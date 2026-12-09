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
    const x = nextInt();
    const y = nextInt();
    const a = Math.min(n, Math.floor(y / 3));
    const need = 2 * n - a;
    out.push(need <= x ? 'YES' : 'NO');
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
