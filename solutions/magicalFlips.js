const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    const state = new Uint8Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    for (let i = 0; i < n; i++) b[i] = readInt();
    let ans = 0;
    for (let bit = 29; bit >= 0; bit--) {
      const mask = 1 << bit;
      let ok = true;
      for (let i = 0; i < n; i++) {
        const s = state[i];
        const fOk = (a[i] & mask) !== 0;
        const bOk = (b[i] & mask) !== 0;
        if (s === 1) {
          if (!fOk) { ok = false; break; }
        } else if (s === 2) {
          if (!bOk) { ok = false; break; }
        } else {
          if (!fOk && !bOk) { ok = false; break; }
        }
      }
      if (ok) {
        ans |= mask;
        for (let i = 0; i < n; i++) {
          if (state[i] === 0) {
            const fOk = (a[i] & mask) !== 0;
            const bOk = (b[i] & mask) !== 0;
            if (fOk && !bOk) state[i] = 1;
            else if (!fOk && bOk) state[i] = 2;
          }
        }
      }
    }
    let flips = 0;
    for (let i = 0; i < n; i++) {
      if (state[i] === 2) flips++;
    }
    print(ans + ' ' + flips);
  }
}

solve();
printAll();
