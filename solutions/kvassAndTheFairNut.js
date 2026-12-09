const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const n = +data[ptr++];
  const s = +data[ptr++];
  let sum = 0;
  let mn = 1e18;
  for (let i = 0; i < n; i++) {
    const v = +data[ptr++];
    sum += v;
    if (v < mn) mn = v;
  }
  if (sum < s) {
    console.log(-1);
    return;
  }
  const extra = sum - n * mn;
  if (extra >= s) {
    console.log(mn);
  } else {
    const rem = s - extra;
    const mod = rem % n;
    const take = (rem - mod) / n + (mod > 0 ? 1 : 0);
    console.log(mn - take);
  }
}

solve();
