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
    const k = nextInt();
    let sum = 0;
    let mx = 0;
    let ans = 0;
    let stopped = false;
    for (let i = 0; i < n; i++) {
      const x = nextInt();
      if (!stopped) {
        sum += x;
        if (x > mx) mx = x;
        if (sum - mx <= k) ans = i + 1;
        else stopped = true;
      }
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
