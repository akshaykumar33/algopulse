const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);

const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const k = nextInt();
    const x = nextInt();
    const a = nextInt();
    let total = 0;
    let ok = true;
    for (let i = 0; i <= x; i++) {
      const y = Math.floor(total / (k - 1)) + 1;
      total += y;
      if (total > a) {
        ok = false;
        break;
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
}

solve();
console.log(out.join('\n'));
