const fs = require('fs');
const toks = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +toks[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const x = +toks[ptr++], y = +toks[ptr++], z = +toks[ptr++];
  if ((x * y) % z === 0) out.push((x * y) + ' ' + z);
  else if ((x * z) % y === 0) out.push((x * z) + ' ' + y);
  else if ((y * z) % x === 0) out.push((y * z) + ' ' + x);
  else out.push('-1');
}
console.log(out.join('\n'));
