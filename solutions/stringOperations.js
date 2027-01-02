const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const nextInt = () => parseInt(input[idx++], 10);
const nextStr = () => input[idx++];

function solve() {
  const T = nextInt();
  const out = [];
  for (let t = 0; t < T; t++) {
    const s = nextStr();
    const n = s.length;
    const seen = new Set();
    for (let l = 0; l < n; l++) {
      let c1 = 0;
      let ce = 0;
      let co = 0;
      for (let r = l; r < n; r++) {
        if (s.charCodeAt(r) === 49) {
          c1++;
        } else if (c1 & 1) {
          co++;
        } else {
          ce++;
        }
        const len = r - l + 1;
        seen.add(len * 1002001 + c1 * 1001 + ce);
      }
    }
    out.push(seen.size);
  }
  console.log(out.join('\n'));
}

solve();
