const fs = require('fs');
const toks = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +toks[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +toks[ptr++];
  const x = +toks[ptr++];
  let best = 0;
  for (let i = 0; i < n; i++) {
    const v = +toks[ptr++];
    if (v % x === 0 && v > best) best = v;
  }
  out.push(best);
}
console.log(out.join('\n'));
