const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);
const readStr = () => input[idx++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readStr();
    let total0 = 0;
    let total1 = 0;
    let r0 = 0;
    let r1 = 0;
    let prev = -1;
    for (let i = 0; i < n; i++) {
      const ch = s.charCodeAt(i) - 48;
      if (ch === 0) total0++;
      else total1++;
      if (ch !== prev) {
        if (ch === 0) r0++;
        else r1++;
        prev = ch;
      }
    }
    const diff = total0 - total1;
    let best = -1;
    for (let delta = -1; delta <= 1; delta++) {
      if (Math.abs(diff - delta) > 1) continue;
      const rem1 = Math.min(r1, r0 - delta);
      const rem0 = rem1 + delta;
      if (rem0 >= 0 && rem1 >= 0 && rem0 + rem1 > best) {
        best = rem0 + rem1;
      }
    }
    print(best === -1 ? -1 : n - best);
  }
}

solve();
printAll();
