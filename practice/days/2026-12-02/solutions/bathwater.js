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
    const v1 = readInt();
    const t1 = readInt();
    const v2 = readInt();
    const t2 = readInt();
    const v3 = readInt();
    const t3 = readInt();
    if (
      t3 >= t1 &&
      t3 <= t2 &&
      v1 * (t2 - t1) >= v3 * (t2 - t3) &&
      v2 * (t2 - t1) >= v3 * (t3 - t1)
    ) {
      print('YES');
    } else {
      print('NO');
    }
  }
}

solve();
printAll();
