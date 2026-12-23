const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);

const med3 = (a, b, c) => {
  if (a > b) {
    const tmp = a;
    a = b;
    b = tmp;
  }
  if (b > c) {
    const tmp = b;
    b = c;
    c = tmp;
  }
  return a > b ? a : b;
};

const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    let ans = 0;
    for (let i = 0; i + 1 < n; i++) {
      const m = a[i] < a[i + 1] ? a[i] : a[i + 1];
      if (m > ans) ans = m;
    }
    for (let i = 0; i + 2 < n; i++) {
      const m = med3(a[i], a[i + 1], a[i + 2]);
      if (m > ans) ans = m;
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
