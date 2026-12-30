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
    const [n, k] = readIntArray();
    const s = readLine().trim();
    const lastL = s.lastIndexOf('l');
    let prefO = s.charCodeAt(0) === 111 ? 1 : 0;
    let ans = 0;

    for (let i = 1; i < n - 1; i++) {
      const ch = s.charCodeAt(i);
      const costW = ch === 119 ? 0 : 1;
      const costL = lastL > i ? 0 : 1;
      const rem = k - costW - costL;
      if (rem >= 0) {
        let cntO = prefO + rem;
        if (cntO > i) cntO = i;
        if (cntO >= 1 && cntO + 2 > ans) {
          ans = cntO + 2;
        }
      }
      if (ch === 111) prefO++;
    }

    print(ans);
  }
}

solve();
printAll();
