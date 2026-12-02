const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readInt = () => parseInt(tokens[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => {
  if (output.length > 0) console.log(output.join('\n'));
};

function solve() {
  if (tokens.length === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    const ordA = new Int32Array(n);
    const ordB = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      a[i] = readInt();
      b[i] = readInt();
      ordA[i] = i;
      ordB[i] = i;
    }
    ordA.sort((x, y) => a[x] - a[y]);
    ordB.sort((x, y) => b[x] - b[y]);
    const rankB = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      rankB[ordB[i]] = i + 1;
    }
    const bit = new Int32Array(n + 1);
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const r = rankB[ordA[i]];
      let le = 0;
      for (let p = r; p > 0; p -= p & -p) le += bit[p];
      ans += i - le;
      for (let p = r; p <= n; p += p & -p) bit[p]++;
    }
    print(ans);
  }
}

solve();
printAll();
