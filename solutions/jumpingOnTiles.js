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
    const buckets = Array.from({ length: 26 }, () => []);
    for (let i = 0; i < n; i++) {
      buckets[s.charCodeAt(i) - 97].push(i + 1);
    }
    const s0 = s.charCodeAt(0) - 97;
    const s1 = s.charCodeAt(n - 1) - 97;
    const step = s0 <= s1 ? 1 : -1;
    const path = [];
    for (let c = s0; c !== s1 + step; c += step) {
      const b = buckets[c];
      for (let i = 0; i < b.length; i++) path.push(b[i]);
    }
    print(Math.abs(s0 - s1) + ' ' + path.length);
    print(path.join(' '));
  }
}

solve();
printAll();
