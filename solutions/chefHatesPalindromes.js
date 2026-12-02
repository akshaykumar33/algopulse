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
  const small2 = ['', '1 a', '1 ab', '2 aab', '2 aabb', '3 aaabb', '3 aaabbb', '3 aaababb', '3 aaababbb'];
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readInt();
    if (a === 1) {
      print(n + ' ' + 'a'.repeat(n));
    } else if (a >= 3) {
      const s = 'abc'.repeat(Math.ceil(n / 3)).slice(0, n);
      print('1 ' + s);
    } else if (n <= 8) {
      print(small2[n]);
    } else {
      const s = 'aababb'.repeat(Math.ceil(n / 6)).slice(0, n);
      print('4 ' + s);
    }
  }
}

solve();
printAll();
