const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    let a = readInt();
    let b = readInt();
    const c = readInt();
    if (c !== a + 1) {
      print(-1);
      continue;
    }
    let cur = 1;
    let h = 0;
    while (a > 0 || b > 0) {
      const ua = a < cur ? a : cur;
      const rem = cur - ua;
      const ub = b < rem ? b : rem;
      a -= ua;
      b -= ub;
      cur = 2 * ua + ub;
      h++;
    }
    print(h);
  }
}

solve();
printAll();
