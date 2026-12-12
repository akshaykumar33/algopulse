const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    let c1 = 0;
    let m = 0;
    let ePar = 0;
    for (let i = 0; i < n; i++) {
      const a = nextInt();
      if (a === 1) {
        c1++;
      } else {
        m++;
        ePar ^= (a - 2) & 1;
      }
    }
    let aPts = (c1 + 1) >> 1;
    let bPts = c1 >> 1;
    if (m > 0) {
      const turn = c1 & 1;
      const winner = ePar === 1 ? turn : 1 - turn;
      if (winner === 0) aPts += m;
      else bPts += m;
    }
    if (aPts > bPts) print('Alice');
    else if (bPts > aPts) print('Bob');
    else print('Draw');
  }
}

solve();
printAll();
