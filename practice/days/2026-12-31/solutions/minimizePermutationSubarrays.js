const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const p = readIntArray();
    let p1 = 0;
    let p2 = 0;
    let pn = 0;
    for (let i = 0; i < n; i++) {
      if (p[i] === 1) p1 = i + 1;
      else if (p[i] === 2) p2 = i + 1;
      else if (p[i] === n) pn = i + 1;
    }
    const lo = p1 < p2 ? p1 : p2;
    const hi = p1 > p2 ? p1 : p2;
    if (pn < lo) {
      print(`${pn} ${lo}`);
    } else if (pn > hi) {
      print(`${pn} ${hi}`);
    } else {
      print(`${p1} ${p1}`);
    }
  }
}

solve();
printAll();
