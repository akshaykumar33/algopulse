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
    const seen = new Uint8Array(26);
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const c = s.charCodeAt(i) - 97;
      if (!seen[c]) {
        seen[c] = 1;
        ans += n - i;
      }
    }
    print(ans);
  }
}

solve();
printAll();
