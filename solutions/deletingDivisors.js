const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const t = readInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    if (n % 2 === 1) {
      out[tc] = 'Bob';
    } else if ((n & (n - 1)) === 0) {
      let c = 0;
      let x = n;
      while (x > 1) {
        x >>= 1;
        c++;
      }
      out[tc] = c % 2 === 1 ? 'Bob' : 'Alice';
    } else {
      out[tc] = 'Alice';
    }
  }
  console.log(out.join('\n'));
}

solve();
