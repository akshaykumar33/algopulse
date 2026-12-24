const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const nextStr = () => data[idx++];
const out = [];

const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  const grid = new Array(n);
  for (let i = 0; i < n; i++) grid[i] = nextStr();
  let ans = 0;
  const half = n >> 1;
  for (let i = 0; i < half; i++) {
    for (let j = 0; j < half; j++) {
      const c0 = grid[i].charCodeAt(j);
      const c1 = grid[j].charCodeAt(n - 1 - i);
      const c2 = grid[n - 1 - i].charCodeAt(n - 1 - j);
      const c3 = grid[n - 1 - j].charCodeAt(i);
      const mx = Math.max(c0, c1, c2, c3);
      ans += 4 * mx - c0 - c1 - c2 - c3;
    }
  }
  out.push(ans);
}

console.log(out.join('\n'));
