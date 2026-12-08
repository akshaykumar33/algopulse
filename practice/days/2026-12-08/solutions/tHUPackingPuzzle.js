const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  let ct = +data[ptr++];
  let ch = +data[ptr++];
  let cu = +data[ptr++];
  let cost = 0;
  const tu = Math.min(ct, cu);
  cost += 4 * tu;
  ct -= tu;
  cu -= tu;
  const th2 = Math.min(ch, Math.floor(ct / 2));
  cost += 7 * th2;
  ch -= th2;
  ct -= 2 * th2;
  if (ct > 0 && ch > 0) {
    cost += 5;
    ct--;
    ch--;
  }
  if (ct > 0) {
    cost += 2 * ct + 1;
  }
  cost += 3 * (ch + cu);
  out.push(cost);
}
console.log(out.join('\n'));
