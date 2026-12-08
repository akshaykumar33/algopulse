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
  const arr = new Array(n);
  for (let i = 0; i < n; i++) {
    arr[i] = [nextInt(), nextInt()];
  }
  arr.sort((x, y) => x[0] - y[0]);
  let maxB = -1;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const b = arr[i][1];
    if (b < maxB) {
      ans++;
    } else {
      maxB = b;
    }
  }
  console.log(ans);
}

solve();
