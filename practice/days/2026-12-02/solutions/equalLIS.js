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

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    if (n === 2) {
      print('NO');
      continue;
    }
    print('YES');
    if (n === 1) {
      print('1');
      continue;
    }
    const res = new Array(n);
    let idx = 0;
    if (n % 2 === 1) {
      const k = (n - 1) >> 1;
      for (let i = 1; i <= k; i++) res[idx++] = i;
      for (let i = n; i >= k + 1; i--) res[idx++] = i;
    } else {
      const k = n >> 1;
      res[idx++] = k;
      for (let i = 1; i < k; i++) res[idx++] = i;
      for (let i = n; i >= k + 1; i--) res[idx++] = i;
    }
    print(res.join(' '));
  }
}

solve();
printAll();
