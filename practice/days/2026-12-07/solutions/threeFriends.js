const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const x = +data[ptr++];
  const y = +data[ptr++];
  const z = +data[ptr++];
  out.push((x + y === z || x + z === y || y + z === x) ? 'yes' : 'no');
}
console.log(out.join('\n'));
