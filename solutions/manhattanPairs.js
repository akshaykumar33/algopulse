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
    const pts = new Array(n);
    for (let i = 0; i < n; i++) {
      const [x, y] = readIntArray();
      pts[i] = [x, y, i + 1];
    }
    pts.sort((a, b) => a[0] - b[0]);
    const half = n >> 1;
    const left = pts.slice(0, half);
    const right = pts.slice(half);
    left.sort((a, b) => a[1] - b[1]);
    right.sort((a, b) => b[1] - a[1]);
    for (let i = 0; i < half; i++) {
      print(`${left[i][2]} ${right[i][2]}`);
    }
  }
}

solve();
printAll();
