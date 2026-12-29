const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      arr[i] = readInt();
    }
    arr.sort();
    let m = 0;
    for (let i = 0; i < n; i++) {
      if (i === 0 || arr[i] !== arr[i - 1]) {
        arr[m++] = arr[i];
      }
    }
    let ans = 0;
    let l = 0;
    for (let r = 0; r < m; r++) {
      while (arr[r] - arr[l] >= n) l++;
      const len = r - l + 1;
      if (len > ans) ans = len;
    }
    print(ans);
  }
}

solve();
printAll();
