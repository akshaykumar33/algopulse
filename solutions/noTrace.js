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
    const pos = new Map();
    const neg = new Map();
    pos.set(0, 1);

    let sgn = 1;
    let shift = 0;
    let ans = 0;

    for (let i = 0; i < n; i++) {
      const line = readLine().trim();
      if (line.charCodeAt(0) === 83) {
        sgn = -sgn;
        shift = -shift;
      } else {
        shift += parseInt(line.slice(2), 10);
      }
      const mp = sgn === 1 ? pos : neg;
      const c = mp.get(shift) || 0;
      ans += c;
      mp.set(shift, c + 1);
    }

    print(ans);
  }
}

solve();
printAll();
