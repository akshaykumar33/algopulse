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
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) arr[i] = nextInt();
    arr.sort((a, b) => b - a);
    let ans = 0;
    for (let i = 0; i < n; i++) {
      if ((i & 3) < 2) ans += arr[i];
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
