const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const a = BigInt(data[ptr++]);
  const b = BigInt(data[ptr++]);
  const ea = a / 2n;
  const oa = a - ea;
  const eb = b / 2n;
  const ob = b - eb;
  out.push((ea * eb + oa * ob).toString());
}
console.log(out.join('\n'));
