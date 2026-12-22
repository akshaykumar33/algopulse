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
    const pos = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      p[i] = v;
      pos[v] = i + 1;
    }
    const bit = new Int32Array(n + 1);
    let ans = 0;
    let placed = 0;
    for (let v = n; v >= 1; v--) {
      const idx = pos[v];
      let left = 0;
      for (let i = idx; i > 0; i -= i & -i) left += bit[i];
      const right = placed - left;
      ans += left < right ? left : right;
      for (let i = idx; i <= n; i += i & -i) bit[i]++;
      placed++;
    }
    out.push(String(ans));
  }
  console.log(out.join('\n'));
}

solve();
