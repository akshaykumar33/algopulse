const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);

const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const x = nextInt();
    const y = nextInt();
    const z = nextInt();
    const k = nextInt();
    let ans = 0;
    for (let a = 1; a <= x; a++) {
      if (k % a !== 0) continue;
      const ka = k / a;
      for (let b = 1; b <= y; b++) {
        if (ka % b !== 0) continue;
        const c = ka / b;
        if (c <= z) {
          const ways = (x - a + 1) * (y - b + 1) * (z - c + 1);
          if (ways > ans) ans = ways;
        }
      }
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
