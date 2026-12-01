const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const [n, m] = readIntArray();
  const a = [];
  let x = 0;
  for (let i = 0; i < n; i++) {
    a.push(readIntArray());
    x ^= a[i][0];
  }
  const c = new Array(n).fill(1);
  if (x === 0) {
    let found = false;
    for (let i = 0; i < n && !found; i++) {
      for (let j = 1; j < m; j++) {
        if (a[i][j] !== a[i][0]) {
          c[i] = j + 1;
          found = true;
          break;
        }
      }
    }
    if (!found) {
      print('NIE');
      return;
    }
  }
  print('TAK');
  print(c.join(' '));
}

solve();
printAll();
