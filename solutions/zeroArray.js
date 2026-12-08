const fs = require('fs');
const buf = fs.readFileSync(0);
const len = buf.length;
let ptr = 0;

const nextInt = () => {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  if (ptr >= len) return null;
  let neg = false;
  if (buf[ptr] === 45) {
    neg = true;
    ptr++;
  }
  let res = 0;
  while (ptr < len && buf[ptr] > 32) {
    res = res * 10 + (buf[ptr++] - 48);
  }
  return neg ? -res : res;
};

function solve() {
  const n = nextInt();
  if (n === null) return;
  let sum = 0;
  let mx = 0;
  for (let i = 0; i < n; i++) {
    const v = nextInt();
    sum += v;
    if (v > mx) mx = v;
  }
  console.log(sum % 2 === 0 && mx * 2 <= sum ? 'YES' : 'NO');
}

solve();
