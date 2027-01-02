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
    const [n, m] = readIntArray();
    const grid = new Array(n);
    for (let i = 0; i < n; i++) {
      grid[i] = readIntArray();
    }
    let badRow = -1;
    for (let i = 0; i < n; i++) {
      const row = grid[i];
      for (let j = 1; j < m; j++) {
        if (row[j] < row[j - 1]) {
          badRow = i;
          break;
        }
      }
      if (badRow !== -1) break;
    }
    if (badRow === -1) {
      print('1 1');
      continue;
    }
    const sorted = grid[badRow].slice().sort((a, b) => a - b);
    const diff = [];
    for (let j = 0; j < m; j++) {
      if (grid[badRow][j] !== sorted[j]) {
        diff.push(j);
      }
    }
    if (diff.length !== 2) {
      print('-1');
      continue;
    }
    const c1 = diff[0];
    const c2 = diff[1];
    let ok = true;
    for (let i = 0; i < n; i++) {
      const row = grid[i];
      const tmp = row[c1];
      row[c1] = row[c2];
      row[c2] = tmp;
      for (let j = 1; j < m; j++) {
        if (row[j] < row[j - 1]) {
          ok = false;
          break;
        }
      }
      if (!ok) break;
    }
    if (ok) {
      print(`${c1 + 1} ${c2 + 1}`);
    } else {
      print('-1');
    }
  }
}

solve();
printAll();
