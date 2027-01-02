const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readStringArray = () => readLine().trim().split(/\s+/);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readLine().trim();
    const parts = readStringArray();
    const k = parseInt(parts[0], 10);
    const special = new Uint8Array(26);
    for (let i = 1; i <= k; i++) {
      special[parts[i].charCodeAt(0) - 97] = 1;
    }
    let ans = 0;
    let prev = 0;
    for (let i = 0; i < n; i++) {
      if (special[s.charCodeAt(i) - 97]) {
        const diff = i - prev;
        if (diff > ans) ans = diff;
        prev = i;
      }
    }
    print(ans);
  }
}

solve();
printAll();
