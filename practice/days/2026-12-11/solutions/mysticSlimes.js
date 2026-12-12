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
    for (let i = 0; i < n; i++) a[i] = nextInt();
    let ans = 0;
    if (n === 2) {
      ans = a[0] >= a[1] ? a[0] - a[1] : a[1] - a[0];
    } else if (n === 3) {
      ans = a[0] > a[2] ? a[0] : a[2];
      const mid = a[1] - a[0] - a[2];
      if (mid > ans) ans = mid;
    } else {
      ans = a[0] > a[n - 1] ? a[0] : a[n - 1];
      if (a[1] - a[0] > ans) ans = a[1] - a[0];
      if (a[n - 2] - a[n - 1] > ans) ans = a[n - 2] - a[n - 1];
      for (let i = 2; i <= n - 3; i++) {
        if (a[i] > ans) ans = a[i];
      }
    }
    print(ans);
  }
}

solve();
printAll();
