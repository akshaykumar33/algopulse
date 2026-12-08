const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const r = +data[ptr++];
  const l = +data[ptr++];
  const c = +data[ptr++];
  ptr++;
  const ans = 1 - (r * r * c) / (4 * l);
  out.push(ans.toFixed(6));
}
console.log(out.join('\n'));
