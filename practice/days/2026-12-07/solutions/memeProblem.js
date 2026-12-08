const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const d = +data[ptr++];
  const disc = d * d - 4 * d;
  if (disc < 0) {
    out.push('N');
  } else {
    const sq = Math.sqrt(disc);
    out.push('Y ' + ((d + sq) / 2).toFixed(9) + ' ' + ((d - sq) / 2).toFixed(9));
  }
}
console.log(out.join('\n'));
