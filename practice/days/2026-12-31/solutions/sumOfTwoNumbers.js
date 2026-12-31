const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readToken = () => input[inputIndex++];
const readInt = () => parseInt(readToken(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const s = readToken();
    let x = '';
    let y = '';
    let turn = 0;
    for (let i = 0; i < s.length; i++) {
      const d = s.charCodeAt(i) - 48;
      if (d % 2 === 0) {
        const h = d >> 1;
        x += h;
        y += h;
      } else {
        const lo = d >> 1;
        const hi = lo + 1;
        if (turn === 0) {
          x += hi;
          y += lo;
        } else {
          x += lo;
          y += hi;
        }
        turn ^= 1;
      }
    }
    print(parseInt(x, 10) + ' ' + parseInt(y, 10));
  }
}

solve();
printAll();
