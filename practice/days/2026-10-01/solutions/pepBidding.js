const fs = require('fs');
const toks = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +toks[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +toks[ptr++];
  let attA = 0, defA = 0, attP = 0, defP = 0;
  for (let i = 0; i < n; i++) attA += +toks[ptr++];
  for (let i = 0; i < n; i++) defA += +toks[ptr++];
  for (let i = 0; i < n; i++) attP += +toks[ptr++];
  for (let i = 0; i < n; i++) defP += +toks[ptr++];
  if (attA > attP && defA > defP) out.push('A');
  else if (attP > attA && defP > defA) out.push('P');
  else out.push('DRAW');
}
console.log(out.join('\n'));
