const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);

const output = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const p = readInt();
    const q = readInt();
    const n = readInt();
    const ans = Math.floor(((n - 1) * q) / (2 * Math.abs(p - q))) + 1;
    output.push(ans);
  }
}

solve();
console.log(output.join('\n'));
