const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const n = Number(data[ptr++]);
  const h = new Float64Array(n);
  for (let i = 0; i < n; i++) h[i] = Number(data[ptr++]);
  let ans = h[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    const next = ans + 1;
    ans = h[i] > next ? h[i] : next;
  }
  out.push(ans);
}

console.log(out.join('\n'));
