const fs = require('fs');
const toks = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +toks[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +toks[ptr++];
  const a = new Array(n);
  let sum = 0;
  for (let i = 0; i < n; i++) { a[i] = +toks[ptr++]; sum += a[i]; }
  let minLoss = Infinity;
  for (let i = 0; i < n; i++) {
    const b = +toks[ptr++];
    const loss = a[i] - b;
    if (loss < minLoss) minLoss = loss;
  }
  out.push(sum - minLoss);
}
console.log(out.join('\n'));
