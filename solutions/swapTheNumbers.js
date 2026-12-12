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
    const k = nextInt();
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) arr[i] = nextInt();
    if (k >= n) {
      print(arr.join(' '));
      continue;
    }
    if (2 * k <= n) {
      arr.sort();
      print(arr.join(' '));
      continue;
    }
    const leftEnd = n - k;
    const rightStart = k;
    const m = leftEnd + (n - rightStart);
    const sub = new Int32Array(m);
    let idx = 0;
    for (let i = 0; i < leftEnd; i++) sub[idx++] = arr[i];
    for (let i = rightStart; i < n; i++) sub[idx++] = arr[i];
    sub.sort();
    idx = 0;
    for (let i = 0; i < leftEnd; i++) arr[i] = sub[idx++];
    for (let i = rightStart; i < n; i++) arr[i] = sub[idx++];
    print(arr.join(' '));
  }
}

solve();
printAll();
