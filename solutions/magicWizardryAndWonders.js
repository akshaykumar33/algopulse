const fs = require('fs');
const raw = fs.readFileSync(0, 'utf8').trim();
const tokens = raw.length ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = +tokens[ptr++];
  const d = +tokens[ptr++];
  const l = +tokens[ptr++];
  const arr = new Int32Array(n);
  arr.fill(1);
  let cur = n % 2;
  for (let i = 0; i < n; i += 2) {
    if (cur < d) {
      const add = Math.min(l - 1, d - cur);
      arr[i] += add;
      cur += add;
    }
  }
  for (let i = 1; i < n; i += 2) {
    if (cur > d) {
      const sub = Math.min(l - 1, cur - d);
      arr[i] += sub;
      cur -= sub;
    }
  }
  if (cur !== d) {
    console.log('-1');
  } else {
    console.log(arr.join(' '));
  }
}

solve();
