const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;
function nextInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let val = 0;
  while (ptr < len && buf[ptr] > 32) {
    val = val * 10 + (buf[ptr++] - 48);
  }
  return val;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const L = new Int32Array(n);
    const R = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      L[i] = nextInt();
      R[i] = nextInt();
    }
    L.sort();
    R.sort();
    let i = 0;
    let j = 0;
    let ans = n;
    while (j < n) {
      const p = R[j];
      while (j < n && R[j] === p) j++;
      while (i < n && L[i] <= p) i++;
      if (n - i >= 1) {
        const del = i - j;
        if (del < ans) ans = del;
      }
    }
    print(ans === n ? -1 : ans);
  }
}

solve();
printAll();
