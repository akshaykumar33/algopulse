const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readLine().trim();
    const b = readLine().trim();
    const d = a.charCodeAt(0) ^ b.charCodeAt(0);
    let ok = true;
    for (let i = 1; i < n; i++) {
      if ((a.charCodeAt(i) ^ b.charCodeAt(i)) !== d) {
        ok = false;
        break;
      }
    }
    if (!ok) {
      print('NO');
      continue;
    }
    const ops = [];
    for (let i = 0; i < n; i++) {
      if (a.charCodeAt(i) === 49) {
        ops.push((i + 1) + ' ' + (i + 1));
      }
    }
    if ((d ^ (ops.length & 1)) === 1) {
      ops.push('1 ' + n);
      ops.push('1 1');
      ops.push('2 ' + n);
    }
    print('YES');
    print(ops.length);
    for (let i = 0; i < ops.length; i++) print(ops[i]);
  }
}

solve();
printAll();
