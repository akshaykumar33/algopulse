const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const x = +data[ptr++];
  out.push((n % 2 === 0 || x % 2 === 1) ? 'YES' : 'NO');
}
console.log(out.join('\n'));
