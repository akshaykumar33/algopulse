const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);

const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    a.sort((x, y) => x - y);
    if (a[0] < a[1]) {
      out.push('YES');
      continue;
    }
    let ok = false;
    for (let i = 1; i < n; i++) {
      if (a[i] % a[0] !== 0) {
        ok = true;
        break;
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
}

solve();
console.log(out.join('\n'));
