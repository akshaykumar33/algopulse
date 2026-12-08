const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const p = +data[ptr++];
  const hi = Math.floor(p / 2);
  const lo = Math.floor(p / 10);
  let cake = 0, hard = 0;
  for (let i = 0; i < n; i++) {
    const s = +data[ptr++];
    if (s >= hi) cake++;
    if (s <= lo) hard++;
  }
  out.push(cake === 1 && hard === 2 ? 'yes' : 'no');
}
console.log(out.join('\n'));
