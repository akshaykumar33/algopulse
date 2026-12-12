const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

function nextInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && input.charCodeAt(pos) > 32) {
    res = res * 10 + (input.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    for (let i = 0; i < n; i++) b[i] = nextInt();
    let dpA = 0;
    let dpB = 0;
    let ans = 1;
    for (let i = 1; i < n; i++) {
      let nA = i;
      let nB = i;
      if (a[i - 1] < a[i] && dpA < nA) nA = dpA;
      if (b[i - 1] < a[i] && dpB < nA) nA = dpB;
      if (a[i - 1] < b[i] && dpA < nB) nB = dpA;
      if (b[i - 1] < b[i] && dpB < nB) nB = dpB;
      dpA = nA;
      dpB = nB;
      ans += i - (dpA < dpB ? dpA : dpB) + 1;
    }
    print(ans);
  }
}

solve();
printAll();
