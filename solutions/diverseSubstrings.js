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
  const cnt = new Int32Array(10);
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readLine().trim();
    let ans = 0;
    for (let l = 0; l < n; l++) {
      cnt.fill(0);
      let distinct = 0;
      let maxFreq = 0;
      const limit = l + 100 < n ? l + 100 : n;
      for (let r = l; r < limit; r++) {
        const d = s.charCodeAt(r) - 48;
        if (cnt[d] === 0) distinct++;
        cnt[d]++;
        if (cnt[d] > maxFreq) maxFreq = cnt[d];
        if (maxFreq <= distinct) ans++;
      }
    }
    print(ans);
  }
}

solve();
printAll();
