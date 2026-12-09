const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;

function nextInt() {
  while (pos < buf.length && buf[pos] <= 32) pos++;
  let sign = 1;
  if (pos < buf.length && buf[pos] === 45) {
    sign = -1;
    pos++;
  }
  let res = 0;
  while (pos < buf.length && buf[pos] > 32) {
    res = res * 10 + (buf[pos] - 48);
    pos++;
  }
  return res * sign;
}

function solve() {
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const a = [nextInt(), nextInt(), nextInt(), nextInt()];
    let ok = false;
    for (let mask = 1; mask < 16; mask++) {
      let sum = 0;
      for (let i = 0; i < 4; i++) {
        if ((mask >> i) & 1) sum += a[i];
      }
      if (sum === 0) {
        ok = true;
        break;
      }
    }
    out.push(ok ? 'Yes' : 'No');
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
