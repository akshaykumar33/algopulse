const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [n, k] = readIntArray();
    const a = readLine().trim();
    const b = readLine().trim();
    const id = new Array(26).fill(-1);
    let d = 0;
    const ca = new Int32Array(n);
    const eq = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      const c = a.charCodeAt(i) - 97;
      if (id[c] === -1) id[c] = d++;
      ca[i] = id[c];
      eq[i] = a[i] === b[i] ? 1 : 0;
    }
    const need = Math.min(k, d);
    let ans = 0;
    for (let mask = 0; mask < 1 << d; mask++) {
      let bits = 0;
      for (let x = mask; x; x &= x - 1) bits++;
      if (bits !== need) continue;
      let cur = 0, run = 0;
      for (let i = 0; i < n; i++) {
        if (eq[i] || (mask >> ca[i]) & 1) {
          run++;
          cur += run;
        } else run = 0;
      }
      if (cur > ans) ans = cur;
    }
    print(ans);
  }
}

solve();
printAll();
