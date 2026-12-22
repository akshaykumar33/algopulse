const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const c = new Int32Array(n);
    for (let i = 0; i < n; i++) c[i] = readInt();
    const x = readInt();

    let l = 0;
    let r = n - 1;
    let tA = 0;
    let tB = 0;
    let cA = 0;
    let cB = 0;

    while (l <= r) {
      if (tA < tB) {
        tA += c[l++];
        cA++;
      } else if (tB < tA) {
        tB += c[r--] * x;
        cB++;
      } else if (cA >= cB) {
        tA += c[l++];
        cA++;
      } else {
        tB += c[r--] * x;
        cB++;
      }
    }
    print(cA + ' ' + cB);
  }
}

solve();
printAll();
