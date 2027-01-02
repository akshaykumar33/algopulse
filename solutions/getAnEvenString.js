const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  const seen = new Uint8Array(26);
  for (let t = 0; t < T; t++) {
    const s = readLine().trim();
    const n = s.length;
    seen.fill(0);
    let kept = 0;
    for (let i = 0; i < n; i++) {
      const c = s.charCodeAt(i) - 97;
      if (seen[c]) {
        kept += 2;
        seen.fill(0);
      } else {
        seen[c] = 1;
      }
    }
    print(n - kept);
  }
}

solve();
printAll();
