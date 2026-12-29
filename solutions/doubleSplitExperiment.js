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
    const n = readInt();
    const a = readIntArray();
    let total = 0;
    for (let i = 0; i < n; i++) total += a[i];
    const d = total + 1;
    let ans = 0;
    if (d === 0) {
      let pref = 0;
      let cntNeg1 = 0;
      for (let j = 0; j < n - 1; j++) {
        pref += a[j];
        if (j >= 1) {
          if (total - pref === -1) ans += j;
          else ans += cntNeg1;
        }
        if (pref === -1) cntNeg1++;
      }
    } else {
      const freq = new Map();
      let pref = 0;
      for (let j = 0; j < n - 1; j++) {
        pref += a[j];
        if (j >= 1) {
          const y = total - pref + 1;
          if (y !== 0 && d % y === 0) {
            const c = freq.get(d / y);
            if (c !== undefined) ans += c;
          }
        }
        const key = pref + 1;
        freq.set(key, (freq.get(key) || 0) + 1);
      }
    }
    print(ans);
  }
}

solve();
printAll();
