const fs = require('fs');
const toks = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +toks[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +toks[ptr++];
  let prev = +toks[ptr++];
  let ok = false;
  for (let i = 1; i < n; i++) {
    const cur = +toks[ptr++];
    if (cur !== prev) ok = true;
    prev = cur;
  }
  out.push(ok ? 2 : -1);
}
console.log(out.join('\n'));
