const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const cols = [];
    const lens = [];
    let prev = -1;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      if (v === prev) {
        lens[lens.length - 1]++;
      } else {
        cols.push(v);
        lens.push(1);
        prev = v;
      }
    }
    const m = cols.length;
    let add = 0;
    for (let i = 0; i < m; i++) {
      if (lens[i] >= 2) {
        if (i + 1 < m && lens[i + 1] >= 2) {
          add = 2;
          break;
        }
        if (i + 1 < m && (i + 2 >= m || cols[i + 2] !== cols[i])) {
          add = 1;
        }
        if (i - 1 >= 0 && (i - 2 < 0 || cols[i - 2] !== cols[i])) {
          add = 1;
        }
      }
    }
    print(m + add);
  }
}

solve();
printAll();
