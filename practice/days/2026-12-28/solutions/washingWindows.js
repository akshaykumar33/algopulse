const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    let prev = new Int32Array(m);
    let cur = new Int32Array(m);
    for (let i = 0; i < n; i++) {
      let row = '';
      for (let j = 0; j < m; j++) {
        const val = readInt();
        let mx = 0;
        if (i > 0) {
          mx = prev[j];
          if (j > 0 && prev[j - 1] > mx) mx = prev[j - 1];
          if (j + 1 < m && prev[j + 1] > mx) mx = prev[j + 1];
        }
        if (val >= mx) {
          row += '1';
          cur[j] = val;
        } else {
          row += '0';
          cur[j] = mx;
        }
      }
      print(row);
      const tmp = prev;
      prev = cur;
      cur = tmp;
    }
  }
}

solve();
printAll();
