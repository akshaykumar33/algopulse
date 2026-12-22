const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function isValid(arr) {
  for (let i = 0; i + 2 < arr.length; i++) {
    const a = arr[i];
    const b = arr[i + 1];
    const c = arr[i + 2];
    if ((a <= b && b <= c) || (a >= b && b >= c)) return false;
  }
  return true;
}

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();

    if (n <= 2) {
      print(a.join(' '));
      continue;
    }

    a.sort((x, y) => x - y);
    const mid = Math.floor((n + 1) / 2);
    const res1 = new Array(n);
    let p = 0;
    for (let i = 0; i < mid; i++) res1[i * 2] = a[p++];
    for (let i = 0; i < n - mid; i++) res1[i * 2 + 1] = a[p++];
    if (isValid(res1)) {
      print(res1.join(' '));
      continue;
    }

    const lowLen = Math.floor(n / 2);
    const res2 = new Array(n);
    p = 0;
    for (let i = 0; i < lowLen; i++) res2[i * 2 + 1] = a[p++];
    for (let i = 0; i < n - lowLen; i++) res2[i * 2] = a[p++];
    if (isValid(res2)) {
      print(res2.join(' '));
      continue;
    }

    print(-1);
  }
}

solve();
printAll();
