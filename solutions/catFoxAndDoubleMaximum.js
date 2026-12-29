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
    let pos1 = 0;
    for (let i = 0; i < n; i++) {
      if (p[i] === 1) {
        pos1 = i;
        break;
      }
    }
    const peakParity = (pos1 & 1) ^ 1;
    const peaks = [];
    const valleys = [];
    for (let i = 0; i < n; i++) {
      if ((i & 1) === peakParity) peaks.push(i);
      else valleys.push(i);
    }
    peaks.sort((i, j) => p[i] - p[j]);
    valleys.sort((i, j) => p[i] - p[j]);
    const q = new Int32Array(n);
    const half = n >> 1;
    for (let k = 0; k < half; k++) {
      q[peaks[k]] = n - k;
      q[valleys[k]] = half - k;
    }
    print(q.join(' '));
  }
}

solve();
printAll();
