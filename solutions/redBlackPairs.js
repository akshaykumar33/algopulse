const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);
const readStr = () => input[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s0 = readStr();
    const s1 = readStr();
    let prev2 = 0;
    let prev1 = s0.charCodeAt(0) !== s1.charCodeAt(0) ? 1 : 0;
    for (let i = 1; i < n; i++) {
      const vert = prev1 + (s0.charCodeAt(i) !== s1.charCodeAt(i) ? 1 : 0);
      const horz =
        prev2 +
        (s0.charCodeAt(i - 1) !== s0.charCodeAt(i) ? 1 : 0) +
        (s1.charCodeAt(i - 1) !== s1.charCodeAt(i) ? 1 : 0);
      const cur = vert < horz ? vert : horz;
      prev2 = prev1;
      prev1 = cur;
    }
    print(prev1);
  }
}

solve();
printAll();
