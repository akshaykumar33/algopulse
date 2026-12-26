const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const k = nextInt();
    const m = n * n - k;
    if (m === 1) {
      print('NO');
      continue;
    }
    print('YES');
    let rem = m;
    for (let r = 0; r < n; r++) {
      let row = '';
      for (let c = 0; c < n; c++) {
        if (rem > 0) {
          if (r === 0 && c === 0) row += 'R';
          else if (r === 0) row += 'L';
          else row += 'U';
          rem--;
        } else {
          row += r === 0 ? 'R' : 'D';
        }
      }
      print(row);
    }
  }
}

solve();
printAll();
