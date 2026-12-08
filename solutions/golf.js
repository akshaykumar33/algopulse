const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const x = +data[ptr++];
  const k = +data[ptr++];
  if (x % k === 0 || (n + 1 - x) % k === 0) out.push('YES');
  else out.push('NO');
}
console.log(out.join('\n'));
