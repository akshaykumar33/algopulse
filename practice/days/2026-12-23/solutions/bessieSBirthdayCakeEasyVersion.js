const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);

const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const x = nextInt();
    nextInt();
    const v = new Array(x);
    for (let i = 0; i < x; i++) v[i] = nextInt();
    v.sort((a, b) => a - b);
    let ans = x - 2;
    for (let i = 0; i < x; i++) {
      const next = i + 1 < x ? v[i + 1] : v[0] + n;
      if (next - v[i] === 2) ans++;
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
