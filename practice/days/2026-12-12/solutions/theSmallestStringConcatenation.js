const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const readStr = () => tokens[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = readInt();
  const arr = new Array(n);
  for (let i = 0; i < n; i++) {
    arr[i] = readStr();
  }
  arr.sort((a, b) => {
    const la = a.length;
    const lb = b.length;
    const tot = la + lb;
    for (let k = 0; k < tot; k++) {
      const ca = k < la ? a.charCodeAt(k) : b.charCodeAt(k - la);
      const cb = k < lb ? b.charCodeAt(k) : a.charCodeAt(k - lb);
      if (ca !== cb) return ca - cb;
    }
    return 0;
  });
  print(arr.join(''));
}

solve();
printAll();
