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
    const p = new Int32Array(n);
    for (let i = 0; i < n; i++) p[i] = nextInt();
    let l = 0;
    let r = n - 1;
    let turn = 0;
    let res = '';
    while (l < r) {
      const wantAsc = (turn & 1) === 0;
      if (wantAsc) {
        if (p[l] < p[r]) res += 'LR';
        else res += 'RL';
      } else {
        if (p[l] > p[r]) res += 'LR';
        else res += 'RL';
      }
      l++;
      r--;
      turn++;
    }
    if (l === r) res += 'L';
    print(res);
  }
}

solve();
printAll();
