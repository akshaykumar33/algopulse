const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function canFill(grid, n, m, ch) {
  let top = false;
  let bot = false;
  let left = false;
  let right = false;
  for (let c = 0; c < m; c++) {
    if (grid[0][c] === ch) top = true;
    if (grid[n - 1][c] === ch) bot = true;
  }
  for (let r = 0; r < n; r++) {
    if (grid[r][0] === ch) left = true;
    if (grid[r][m - 1] === ch) right = true;
  }
  return top && bot && left && right;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [n, m] = readIntArray();
    const grid = [];
    for (let r = 0; r < n; r++) grid.push(readLine().trim());
    if (canFill(grid, n, m, 'W') || canFill(grid, n, m, 'B')) print('YES');
    else print('NO');
  }
}

solve();
printAll();
