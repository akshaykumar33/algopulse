const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const s = readInt();
    const k = readInt();
    const m = readInt();
    const flips = Math.floor(m / k);
    const elapsed = m % k;
    let top;
    if (s <= k) {
      top = s;
    } else {
      top = flips % 2 === 0 ? s : k;
    }
    const ans = top > elapsed ? top - elapsed : 0;
    print(ans);
  }
}

solve();
printAll();
