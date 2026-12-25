const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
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
    const s = readLine();
    const cnt = [1, 0, 0];
    let p = 0;
    let lose = 0;
    for (let i = 1; i < n; i++) {
      if (s.charCodeAt(i) !== s.charCodeAt(i - 1)) {
        p = (p + 1) % 3;
      }
      lose += cnt[(p + 2) % 3];
      cnt[p]++;
    }
    const total = (n * (n + 1)) / 2;
    print(total - lose);
  }
}

solve();
printAll();
