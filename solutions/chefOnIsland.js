const fs = require('fs');
const toks = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +toks[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const x = +toks[ptr++], y = +toks[ptr++], xr = +toks[ptr++], yr = +toks[ptr++], d = +toks[ptr++];
  out.push(d * xr <= x && d * yr <= y ? 'YES' : 'NO');
}
console.log(out.join('\n'));
