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
    const n = readInt();
    const s = readLine().trim();
    const del = new Uint8Array(n + 1);
    let ans = 0;
    for (let k = 1; k <= n; k++) {
      for (let m = k; m <= n; m += k) {
        if (s.charCodeAt(m - 1) === 49) break;
        if (del[m] === 0) {
          del[m] = 1;
          ans += k;
        }
      }
    }
    print(ans);
  }
}

solve();
printAll();
