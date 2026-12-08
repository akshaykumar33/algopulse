const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let sum = 0;
  for (let i = 0; i < n; i++) sum += +data[ptr++];
  out.push((sum & 1) === 0 ? 'YES' : 'NO');
}
console.log(out.join('\n'));
