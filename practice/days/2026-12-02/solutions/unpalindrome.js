const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

const readInt = () => {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = input.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
};

const readIntArray = (n) => {
  const arr = new Int32Array(n);
  for (let i = 0; i < n; i++) arr[i] = readInt();
  return arr;
};

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray(n);
    let pal = true;
    for (let i = 0, j = n - 1; i < j; i++, j--) {
      if (a[i] !== a[j]) {
        pal = false;
        break;
      }
    }
    if (pal) {
      print('NO');
      continue;
    }
    const seen = new Uint8Array(n + 1);
    for (let i = 0; i < n; i++) {
      if (a[i] <= n) seen[a[i]] = 1;
    }
    let x = 1;
    for (let v = 1; v <= n; v++) {
      if (!seen[v]) {
        x = v;
        break;
      }
    }
    print('YES ' + x);
  }
}

solve();
printAll();
