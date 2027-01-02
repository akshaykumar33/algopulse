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
    const firstCnt = new Int32Array(11);
    const secondCnt = new Int32Array(11);
    const pairCnt = new Int32Array(121);
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const s = readLine().trim();
      const u = s.charCodeAt(0) - 97;
      const v = s.charCodeAt(1) - 97;
      const idx = u * 11 + v;
      ans += firstCnt[u] + secondCnt[v] - 2 * pairCnt[idx];
      firstCnt[u]++;
      secondCnt[v]++;
      pairCnt[idx]++;
    }
    print(ans);
  }
}

solve();
printAll();
