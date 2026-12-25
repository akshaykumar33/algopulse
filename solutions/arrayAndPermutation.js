const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const pos = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      pos[readInt()] = i;
    }
    let ok = true;
    let prevVal = -1;
    let prevPos = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      if (v !== prevVal) {
        const curPos = pos[v];
        if (curPos <= prevPos) ok = false;
        prevPos = curPos;
        prevVal = v;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
