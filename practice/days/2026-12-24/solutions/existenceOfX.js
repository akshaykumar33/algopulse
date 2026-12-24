const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);

const output = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const a = readInt();
    const b = readInt();
    const c = readInt();
    let dp = 1;
    for (let bit = 0; bit < 27; bit++) {
      const ab = (a >> bit) & 1;
      const bb = (b >> bit) & 1;
      const cb = (c >> bit) & 1;
      let ndp = 0;
      for (let carry = 0; carry <= 1; carry++) {
        if (((dp >> carry) & 1) === 0) continue;
        for (let x = 0; x <= 1; x++) {
          const s = (ab ^ x) + (bb ^ x) + carry;
          if ((s & 1) === (cb ^ x)) {
            ndp |= 1 << (s >> 1);
          }
        }
      }
      dp = ndp;
      if (dp === 0) break;
    }
    output.push((dp & 1) !== 0 ? 'YES' : 'NO');
  }
}

solve();
console.log(output.join('\n'));
