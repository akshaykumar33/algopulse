const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const maxT = +data[ptr++];
  const maxN = +data[ptr++];
  const sumN = +data[ptr++];
  const full = Math.min(maxT, Math.floor(sumN / maxN));
  let ans = full * maxN * maxN;
  if (full < maxT) {
    const rem = sumN - full * maxN;
    ans += rem * rem;
  }
  out.push(ans);
}
console.log(out.join('\n'));
