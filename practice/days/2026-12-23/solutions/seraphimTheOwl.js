const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);

const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const a = new Array(n);
    const b = new Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    for (let i = 0; i < n; i++) b[i] = nextInt();
    let tail = 0;
    for (let i = n - 1; i >= m; i--) {
      tail += a[i] < b[i] ? a[i] : b[i];
    }
    let ans = Infinity;
    let pref = 0;
    for (let i = m - 1; i >= 0; i--) {
      const cost = tail + pref + a[i];
      if (cost < ans) ans = cost;
      pref += a[i] < b[i] ? a[i] : b[i];
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
