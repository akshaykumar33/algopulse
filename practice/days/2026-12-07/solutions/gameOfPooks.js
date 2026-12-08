const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  if (n === 2) out.push(1);
  else if (n === 3) out.push(2);
  else out.push(n);
}
console.log(out.join('\n'));
