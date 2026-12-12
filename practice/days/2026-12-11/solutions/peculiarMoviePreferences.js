const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);
const readStr = () => input[inputIndex++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const s2 = new Set();
    const s3 = new Set();
    const s3p = new Set();
    let ok = false;
    for (let i = 0; i < n; i++) {
      const s = readStr();
      if (ok) continue;
      const len = s.length;
      if (len === 1 || s[0] === s[len - 1]) {
        ok = true;
        continue;
      }
      if (len === 2) {
        const rev = s[1] + s[0];
        if (s2.has(rev) || s3p.has(rev)) {
          ok = true;
          continue;
        }
        s2.add(s);
      } else {
        const rev = s[2] + s[1] + s[0];
        if (s3.has(rev) || s2.has(s[2] + s[1])) {
          ok = true;
          continue;
        }
        s3.add(s);
        s3p.add(s[0] + s[1]);
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
