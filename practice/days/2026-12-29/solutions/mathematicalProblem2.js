const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    if (n === 1) {
      print('1');
      continue;
    }
    let cur = ['169', '196', '961'];
    for (let len = 5; len <= n; len += 2) {
      const next = new Array(len);
      for (let i = 0; i < cur.length; i++) {
        next[i] = cur[i] + '00';
      }
      const z = '0'.repeat((len - 3) >> 1);
      next[len - 2] = '1' + z + '6' + z + '9';
      next[len - 1] = '9' + z + '6' + z + '1';
      cur = next;
    }
    for (let i = 0; i < cur.length; i++) {
      print(cur[i]);
    }
  }
}

solve();
printAll();
