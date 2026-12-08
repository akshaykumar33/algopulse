const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let root = 0;
  let prev = 0;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const x = +data[ptr++];
    if (i === 0 || x <= root || x > prev + 1) {
      root = x;
      ans++;
    }
    prev = x;
  }
  out.push(ans);
}
console.log(out.join('\n'));
