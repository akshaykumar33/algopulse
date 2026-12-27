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
    const a = readIntArray();
    let mn = a[0];
    let mx = a[0];
    let mxCnt = 1;
    let parity = a[0] & 1;
    for (let i = 1; i < n; i++) {
      const v = a[i];
      parity ^= v & 1;
      if (v < mn) mn = v;
      if (v > mx) {
        mx = v;
        mxCnt = 1;
      } else if (v === mx) {
        mxCnt++;
      }
    }
    const diff = mx - mn;
    if (diff > k + 1 || (diff === k + 1 && mxCnt > 1)) {
      print('Jerry');
    } else {
      print(parity === 1 ? 'Tom' : 'Jerry');
    }
  }
}

solve();
printAll();
