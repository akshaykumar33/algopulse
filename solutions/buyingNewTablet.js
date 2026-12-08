const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const b = +data[ptr++];
  let best = 0;
  for (let i = 0; i < n; i++) {
    const w = +data[ptr++];
    const h = +data[ptr++];
    const p = +data[ptr++];
    if (p <= b && w * h > best) best = w * h;
  }
  out.push(best === 0 ? 'no tablet' : best);
}
console.log(out.join('\n'));
