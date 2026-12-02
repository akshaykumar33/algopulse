const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens.length === 0 || tokens[0] === '') return;
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const a = new Int32Array(n);
    let tot = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      a[i] = v;
      tot ^= v;
    }
    if (tot === 0) {
      print('YES');
      continue;
    }
    let cur = 0;
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      cur ^= a[i];
      if (cur === tot) {
        cnt++;
        cur = 0;
      }
    }
    print(cnt >= 2 ? 'YES' : 'NO');
  }
}

solve();
printAll();
