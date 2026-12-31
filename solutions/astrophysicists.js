const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readBigIntArray = () => readLine().trim().split(/\s+/).map(BigInt);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [n, k, g] = readBigIntArray();
    const total = k * g;
    const h = (g - 1n) / 2n;
    const maxFirst = (n - 1n) * h;
    if (total <= maxFirst) {
      print(total.toString());
      continue;
    }
    const rem = total - maxFirst;
    const r = rem % g;
    let saved = maxFirst;
    if (r <= h) {
      saved += r;
    } else {
      saved -= g - r;
    }
    print(saved.toString());
  }
}

solve();
printAll();
