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
  const a = nextInt();
  const b = nextInt();
  const s = String(a - b);
  const first = s[0] === '1' ? '2' : '1';
  process.stdout.write(first + s.slice(1) + '\n');
}

solve();
