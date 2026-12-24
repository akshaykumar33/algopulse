const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const out = [];

const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  const cnt = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    cnt[nextInt()]++;
  }
  let ans = 0n;
  let smaller = 0n;
  for (let v = 0; v <= n; v++) {
    const c = BigInt(cnt[v]);
    if (c >= 3n) {
      ans += (c * (c - 1n) * (c - 2n)) / 6n;
    }
    if (c >= 2n) {
      ans += ((c * (c - 1n)) / 2n) * smaller;
    }
    smaller += c;
  }
  out.push(ans.toString());
}

console.log(out.join('\n'));
