const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const out = [];

const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  const m = nextInt();
  const a = new Int32Array(n);
  let x = 0;
  for (let i = 0; i < n; i++) {
    const v = nextInt();
    a[i] = v;
    x ^= v;
  }
  let bOr = 0;
  for (let i = 0; i < m; i++) {
    bOr |= nextInt();
  }
  let y = 0;
  for (let i = 0; i < n; i++) {
    y ^= a[i] | bOr;
  }
  if (n & 1) {
    out.push(x + ' ' + y);
  } else {
    out.push(y + ' ' + x);
  }
}

console.log(out.join('\n'));
