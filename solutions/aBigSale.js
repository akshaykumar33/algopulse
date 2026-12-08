const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let lossNum = 0;
  for (let i = 0; i < n; i++) {
    const p = +data[ptr++];
    const q = +data[ptr++];
    const d = +data[ptr++];
    lossNum += p * q * d * d;
  }
  out.push((lossNum / 10000).toFixed(10));
}
console.log(out.join('\n'));
