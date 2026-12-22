const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

function solve() {
  if (!data[0]) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const p = new Int32Array(n);
    for (let i = 0; i < n; i++) p[i] = nextInt();
    let dp = 1n;
    let ans = 1n;
    for (let i = 1; i < n; i++) {
      if (p[i - 1] > p[i]) {
        dp += BigInt(i + 1);
      } else {
        dp += 1n;
      }
      ans += dp;
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
