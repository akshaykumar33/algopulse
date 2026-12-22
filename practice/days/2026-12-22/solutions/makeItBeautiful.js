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
    let k = BigInt(data[ptr++]);
    const zeros = new Int32Array(62);
    let ans = 0;
    for (let i = 0; i < n; i++) {
      let x = nextInt();
      for (let b = 0; b < 62; b++) {
        if ((x & 1) === 1) ans++;
        else zeros[b]++;
        x = Math.floor(x / 2);
      }
    }
    for (let b = 0; b < 62; b++) {
      const cost = 1n << BigInt(b);
      if (cost > k) break;
      const can = k / cost;
      const take = can < BigInt(zeros[b]) ? Number(can) : zeros[b];
      ans += take;
      k -= BigInt(take) * cost;
    }
    out.push(String(ans));
  }
  console.log(out.join('\n'));
}

solve();
