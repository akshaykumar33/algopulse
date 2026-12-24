const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const d = nextInt();
    const c = new Int32Array(n);
    for (let i = 0; i < n; i++) c[i] = nextInt();
    c.sort();

    let lo = 0;
    let hi = c[n - 1] - c[0] + d;
    for (let it = 0; it < 70; it++) {
      const mid = (lo + hi) * 0.5;
      let cur = c[0];
      let ok = true;
      for (let i = 1; i < n; i++) {
        cur += mid;
        if (cur < c[i]) cur = c[i];
        if (cur > c[i] + d) {
          ok = false;
          break;
        }
      }
      if (ok) lo = mid;
      else hi = mid;
    }
    out.push(lo.toFixed(10));
  }
}

solve();
console.log(out.join('\n'));
