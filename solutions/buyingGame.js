const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    let sumA = 0;
    for (let i = 0; i < n; i++) {
      a[i] = nextInt();
      sumA += a[i];
    }
    for (let i = 0; i < n; i++) b[i] = nextInt();
    if (n === 1) {
      print(b[0]);
      continue;
    }
    let cntNeg = 0;
    let negSum = 0;
    let maxNeg = -1e18;
    let minNonNeg = 1e18;
    for (let i = 0; i < n; i++) {
      const d = b[i] - a[i];
      if (d < 0) {
        cntNeg++;
        negSum += d;
        if (d > maxNeg) maxNeg = d;
      } else {
        if (d < minNonNeg) minNonNeg = d;
      }
    }
    let ans = sumA + negSum;
    if (cntNeg === n - 1) {
      const opt1 = sumA + negSum + minNonNeg;
      const opt2 = sumA + negSum - maxNeg;
      ans = opt1 < opt2 ? opt1 : opt2;
    }
    print(ans);
  }
}

solve();
printAll();
