const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);
const readStr = () => input[inputIndex++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readStr();
    let cntL = 0;
    let cntR = 0;
    let cntU = 0;
    let cntD = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const ch = s[i];
      if (ch === 'R') {
        ans += cntL;
        cntR = cntL + cntR + 1;
        cntL = 0;
        cntU = 0;
        cntD = 0;
      } else if (ch === 'L') {
        ans += cntR;
        cntL = cntL + cntR + 1;
        cntR = 0;
        cntU = 0;
        cntD = 0;
      } else if (ch === 'U') {
        ans += cntD;
        cntU = cntU + cntD + 1;
        cntD = 0;
        cntL = 0;
        cntR = 0;
      } else {
        ans += cntU;
        cntD = cntU + cntD + 1;
        cntU = 0;
        cntL = 0;
        cntR = 0;
      }
    }
    print(ans);
  }
}

solve();
printAll();
