const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const out = [];

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const x = nextInt();
    const y = nextInt();
    const n = x + y;
    if (x > y || (n % 2 === 0 && x === 0)) {
      out.push('NO');
      continue;
    }
    out.push('YES');
    if (n % 2 === 1) {
      const pathLen = 2 * x + 1;
      for (let i = 1; i < pathLen; i++) {
        out.push(`${i} ${i + 1}`);
      }
      for (let i = pathLen + 1; i <= n; i++) {
        out.push(`1 ${i}`);
      }
    } else {
      const pathLen = 2 * x;
      for (let i = 1; i < pathLen; i++) {
        out.push(`${i} ${i + 1}`);
      }
      for (let i = pathLen + 1; i <= n; i++) {
        out.push(`1 ${i}`);
      }
    }
  }
}

solve();
console.log(out.join('\n'));
