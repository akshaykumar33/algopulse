const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) {
      const row = new Int32Array(n);
      for (let j = 0; j < n; j++) row[j] = readInt();
      a[i] = row;
    }
    const col = new Int32Array(n);
    const pref = new Int32Array(n + 1);
    let ans = 0;
    for (let r1 = 0; r1 < n; r1++) {
      col.fill(0);
      for (let r2 = r1; r2 < n; r2++) {
        const row = a[r2];
        for (let c = 0; c < n; c++) {
          col[c] ^= row[c];
          pref[c + 1] = pref[c] ^ col[c];
        }
        for (let c1 = 0; c1 < n; c1++) {
          const p1 = pref[c1];
          for (let c2 = c1 + 1; c2 <= n; c2++) {
            const val = p1 ^ pref[c2];
            if (val > ans) ans = val;
          }
        }
      }
    }
    print(ans);
  }
}

solve();
printAll();
