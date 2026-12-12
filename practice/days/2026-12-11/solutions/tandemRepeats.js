const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const t = readInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const s = input[ptr++];
    const n = s.length;
    let ans = 0;
    for (let d = n >> 1; d >= 1; d--) {
      let run = 0;
      const lim = n - d;
      for (let i = 0; i < lim; i++) {
        const a = s.charCodeAt(i);
        const b = s.charCodeAt(i + d);
        if (a === b || a === 63 || b === 63) {
          run++;
          if (run === d) {
            ans = 2 * d;
            break;
          }
        } else {
          run = 0;
        }
      }
      if (ans > 0) break;
    }
    out[tc] = ans;
  }
  console.log(out.join('\n'));
}

solve();
