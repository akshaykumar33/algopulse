const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  let e = +data[ptr++];
  const k = +data[ptr++];
  let ans = 0;
  while (e > 0) {
    ans++;
    e = Math.floor(e / k);
  }
  out.push(ans);
}
console.log(out.join('\n'));
