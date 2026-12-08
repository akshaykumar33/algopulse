const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
let minSp = Infinity;
let ans = 0;
for (let i = 0; i < n; i++) {
  const x = +data[ptr++];
  if (x <= minSp) {
    minSp = x;
    ans++;
  }
}
console.log(ans);
