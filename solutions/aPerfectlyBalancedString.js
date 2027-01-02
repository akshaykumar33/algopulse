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
  for (let t = 0; t < T; t++) {
    const s = readLine().trim();
    const n = s.length;
    const seen = new Uint8Array(26);
    let k = 0;
    for (let i = 0; i < n; i++) {
      const c = s.charCodeAt(i) - 97;
      if (!seen[c]) {
        seen[c] = 1;
        k++;
      }
    }
    let ok = true;
    const block = new Uint8Array(26);
    for (let i = 0; i < k; i++) {
      const c = s.charCodeAt(i) - 97;
      if (block[c]) {
        ok = false;
        break;
      }
      block[c] = 1;
    }
    if (ok) {
      for (let i = k; i < n; i++) {
        if (s[i] !== s[i - k]) {
          ok = false;
          break;
        }
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
