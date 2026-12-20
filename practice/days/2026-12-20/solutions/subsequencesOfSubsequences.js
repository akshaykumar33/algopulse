const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const out = [];

function solve() {
  const T = Number(tokens[idx++]);
  const basis = new Int32Array(30);
  for (let t = 0; t < T; t++) {
    const n = Number(tokens[idx++]);
    const k = Number(tokens[idx++]);
    if (k === n) {
      let x = 0;
      for (let i = 0; i < n; i++) x ^= Number(tokens[idx++]);
      out.push(x === 0 ? 1 : 2);
      continue;
    }
    basis.fill(0);
    let rank = 0;
    const insert = (x) => {
      for (let b = 29; b >= 0; b--) {
        if ((x & (1 << b)) === 0) continue;
        if (basis[b] === 0) {
          basis[b] = x;
          rank++;
          return;
        }
        x ^= basis[b];
      }
    };
    const first = Number(tokens[idx++]);
    if ((k & 1) === 1) {
      insert(first);
      for (let i = 1; i < n; i++) insert(Number(tokens[idx++]));
    } else {
      for (let i = 1; i < n; i++) insert(Number(tokens[idx++]) ^ first);
    }
    out.push(2 ** rank);
  }
}

solve();
console.log(out.join('\n'));
