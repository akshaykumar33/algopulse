const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readInt = () => parseInt(tokens[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const freq = new Int32Array(100005);

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) arr[i] = readInt();
    let l = 0;
    let distinct = 0;
    let ans = 0;
    for (let r = 0; r < n; r++) {
      const x = arr[r];
      if (freq[x] === 0) distinct++;
      freq[x]++;
      while (distinct === k) {
        const y = arr[l];
        freq[y]--;
        if (freq[y] === 0) distinct--;
        l++;
      }
      const len = r - l + 1;
      if (len > ans) ans = len;
    }
    for (let i = 0; i < n; i++) freq[arr[i]] = 0;
    print(ans);
  }
}

solve();
printAll();
