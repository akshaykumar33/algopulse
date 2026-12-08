const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const deg = new Int32Array(n + 1);
for (let i = 0; i < n - 1; i++) {
  deg[+data[ptr++]]++;
  deg[+data[ptr++]]++;
}
let ans = 0;
for (let i = 1; i <= n; i++) {
  const d = deg[i];
  ans += (d * (d - 1)) / 2;
}
console.log(ans);
