const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;
const readLine = () => input[inputIndex++];
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const g = [];
  for (let i = 0; i < 6; i++) g.push(readLine().trim().split(''));
  const val = [
    [3, 3, 0, 4, 4, 0, 3, 3],
    [3, 3, 0, 4, 4, 0, 3, 3],
    [2, 2, 0, 3, 3, 0, 2, 2],
    [2, 2, 0, 3, 3, 0, 2, 2],
    [1, 1, 0, 2, 2, 0, 1, 1],
    [1, 1, 0, 2, 2, 0, 1, 1]
  ];
  let best = -1, bi = 0, bj = 0;
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 8; j++) {
      if (g[i][j] === '.' && val[i][j] > best) {
        best = val[i][j];
        bi = i;
        bj = j;
      }
    }
  }
  g[bi][bj] = 'P';
  for (let i = 0; i < 6; i++) print(g[i].join(''));
}

solve();
printAll();
