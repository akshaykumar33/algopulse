const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const out = [];

const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  const a = new Float64Array(n);
  for (let i = 0; i < n; i++) a[i] = nextInt();
  a.sort();
  let l = 0;
  let r = n - 1;
  let x = 0;
  let ans = 0;
  while (l < r) {
    if (x + a[l] < a[r]) {
      x += a[l];
      ans += a[l];
      l++;
    } else {
      const need = a[r] - x;
      a[l] -= need;
      ans += need + 1;
      x = 0;
      r--;
      if (a[l] === 0) l++;
    }
  }
  if (l === r) {
    const rem = a[l];
    if (rem === 1) {
      ans += 1;
    } else if (rem > 1) {
      const d = Math.floor((rem - x) / 2);
      ans += d + 1 + (rem - x - 2 * d);
    }
  }
  out.push(ans);
}

console.log(out.join('\n'));
