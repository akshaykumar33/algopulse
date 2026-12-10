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
  const n = nextInt();
  const cnt = new Int32Array(20);
  for (let i = 0; i < n; i++) {
    const x = nextInt();
    for (let b = 0; b < 20; b++) {
      if ((x >> b) & 1) cnt[b]++;
    }
  }
  let ans = 0n;
  for (let i = 0; i < n; i++) {
    let val = 0;
    for (let b = 0; b < 20; b++) {
      if (i < cnt[b]) val |= 1 << b;
    }
    if (val === 0) break;
    const bv = BigInt(val);
    ans += bv * bv;
  }
  process.stdout.write(ans.toString() + '\n');
}

solve();
