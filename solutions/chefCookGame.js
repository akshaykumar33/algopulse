const fs = require('fs');

const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    let g = 0;
    for (let i = 0; i < n; i++) {
      const a = nextInt();
      if ((a & 1) === 1) {
        g ^= n - 1 - i;
      }
    }
    print(g !== 0 ? 'Chef' : 'Cook');
  }
}

solve();
printAll();
