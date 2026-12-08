const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const x = +data[ptr++];
  const y = +data[ptr++];
  const win = 6 - x - y;
  out.push(win > 0 ? win / 6 : 0);
}
console.log(out.join('\n'));
