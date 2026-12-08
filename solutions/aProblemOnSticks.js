const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const set = new Set();
  for (let i = 0; i < n; i++) {
    const v = +data[ptr++];
    if (v > 0) set.add(v);
  }
  out.push(set.size);
}
console.log(out.join('\n'));
