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
  const arr = new Int32Array(n);
  let minVal = 1e9;
  let minIdx = 0;
  for (let i = 0; i < n; i++) {
    let v = nextInt();
    if (v >= 0) v = -v - 1;
    arr[i] = v;
    if (v < minVal) {
      minVal = v;
      minIdx = i;
    }
  }
  if (n % 2 === 1) {
    arr[minIdx] = -arr[minIdx] - 1;
  }
  console.log(arr.join(' '));
}

solve();
