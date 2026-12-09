const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const n = +data[ptr++];
  const res = [];
  let prev = +data[ptr++];
  res.push(prev);
  let k = 0;
  for (let i = 1; i < n; i++) {
    const cur = +data[ptr++];
    if (gcd(prev, cur) > 1) {
      res.push(1);
      k++;
    }
    res.push(cur);
    prev = cur;
  }
  console.log(k + '\n' + res.join(' '));
}

solve();
