const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const out = [];

const gcd = (a, b) => {
  while (b !== 0) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
};

const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  const a = new Float64Array(n);
  for (let i = 0; i < n; i++) a[i] = nextInt();
  if (n === 1) {
    out.push(1);
    continue;
  }
  a.sort();
  let g = 0;
  for (let i = 1; i < n; i++) {
    g = gcd(g, a[i] - a[i - 1]);
  }
  const mx = a[n - 1];
  let ans = 0;
  for (let i = 0; i < n; i++) {
    ans += (mx - a[i]) / g;
  }
  let extra = n;
  for (let i = n - 1; i > 0; i--) {
    if (a[i] - a[i - 1] > g) {
      extra = (mx - (a[i] - g)) / g;
      break;
    }
  }
  out.push(ans + extra);
}

console.log(out.join('\n'));
