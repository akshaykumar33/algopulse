const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const n = +data[ptr++];
  const p = +data[ptr++];
  const q = +data[ptr++];
  const s = data[ptr++];
  for (let x = 0; x * p <= n; x++) {
    const rem = n - x * p;
    if (rem % q === 0) {
      const y = rem / q;
      const out = [x + y];
      let idx = 0;
      for (let i = 0; i < x; i++) {
        out.push(s.slice(idx, idx + p));
        idx += p;
      }
      for (let i = 0; i < y; i++) {
        out.push(s.slice(idx, idx + q));
        idx += q;
      }
      console.log(out.join('\n'));
      return;
    }
  }
  console.log(-1);
}

solve();
