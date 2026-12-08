const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let p = 0, neg = 0;
  for (let i = 0; i < n; i++) {
    const v = +data[ptr++];
    if (v > 0) p++;
    else if (v < 0) neg++;
  }
  out.push((p * (p - 1)) / 2 + (neg * (neg - 1)) / 2);
}
console.log(out.join('\n'));
