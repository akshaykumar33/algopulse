const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let sz = 0;
  let ok = true;
  for (let i = 0; i < n; i++) {
    if (+data[ptr++] === 1) sz++;
    else {
      sz--;
      if (sz < 0) ok = false;
    }
  }
  out.push(ok ? 'Valid' : 'Invalid');
}
console.log(out.join('\n'));
