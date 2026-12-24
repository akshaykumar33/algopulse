const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => Number(data[idx++]);
const out = [];

const t = nextInt();
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  const m = nextInt();
  const k = nextInt();
  if (k === 1) {
    out.push(1);
  } else if (k === 2) {
    if (m <= n) out.push(m);
    else out.push(n + Math.floor(m / n) - 1);
  } else if (k === 3) {
    if (m <= n) out.push(0);
    else out.push(m - n - (Math.floor(m / n) - 1));
  } else {
    out.push(0);
  }
}

console.log(out.join('\n'));
