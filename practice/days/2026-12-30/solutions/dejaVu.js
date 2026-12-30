const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const pow2 = new Array(31);
pow2[0] = 1;
for (let i = 1; i <= 30; i++) pow2[i] = pow2[i - 1] * 2;

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const q = readInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    const ops = [];
    let minX = 31;
    for (let i = 0; i < q; i++) {
      const x = readInt();
      if (x < minX) {
        minX = x;
        ops.push(x);
      }
    }
    const opLen = ops.length;
    for (let i = 0; i < n; i++) {
      let val = a[i];
      for (let j = 0; j < opLen; j++) {
        const x = ops[j];
        if (val % pow2[x] === 0) val += pow2[x - 1];
      }
      a[i] = val;
    }
    print(a.join(' '));
  }
}

solve();
printAll();
