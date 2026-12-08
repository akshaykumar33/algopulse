const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const x = +data[ptr++];
  const y = +data[ptr++];
  const z = +data[ptr++];
  if (x >= y) out.push('PIZZA');
  else if (x >= z) out.push('BURGER');
  else out.push('NOTHING');
}
console.log(out.join('\n'));
