const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const x = +data[ptr++];
  const y = +data[ptr++];
  out.push(((Math.abs(x) + Math.abs(y)) & 1) === 0 ? 'YES' : 'NO');
}
console.log(out.join('\n'));
