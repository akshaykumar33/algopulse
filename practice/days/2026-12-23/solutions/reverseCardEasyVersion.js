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
    let ans = n;
    for (let b = 2; b <= m; b++) {
      const bb = b * b;
      if (bb > n + b) break;
      ans += Math.floor((n + b) / bb);
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
