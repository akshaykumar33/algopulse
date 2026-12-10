const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function nextInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const p = nextInt();
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) arr[i] = nextInt();

    const INF = 2000000000;
    const req = new Int32Array(n);
    let curMax = INF;
    for (let i = 0; i < n; i++) {
      if (arr[i] === 0) {
        curMax = 0;
      } else if (curMax !== INF && arr[i] > curMax) {
        curMax = arr[i];
      }
      req[i] = curMax;
    }

    curMax = INF;
    for (let i = n - 1; i >= 0; i--) {
      if (arr[i] === 0) {
        curMax = 0;
      } else if (curMax !== INF && arr[i] > curMax) {
        curMax = arr[i];
      }
      if (curMax < req[i]) req[i] = curMax;
    }

    const res = new Array(n);
    for (let i = 0; i < n; i++) {
      const v = req[i];
      res[i] = v === 0 ? 0 : Math.floor((v + p - 1) / p);
    }
    print(res.join(' '));
  }
}

solve();
printAll();
