const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const out = [];

const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  const k = nextInt();
  const b = new Int32Array(n);
  for (let i = 0; i < n; i++) b[i] = nextInt();
  let last = n - 1;
  const steps = Math.min(k, n);
  let ok = true;
  for (let i = 0; i < steps; i++) {
    const x = b[last];
    if (x > n) {
      ok = false;
      break;
    }
    last -= x;
    if (last < 0) last += n;
  }
  out.push(ok ? 'Yes' : 'No');
}

console.log(out.join('\n'));
