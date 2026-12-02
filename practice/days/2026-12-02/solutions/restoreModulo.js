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
    let mx = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      a[i] = v;
      if (v > mx) mx = v;
    }
    if (n <= 1) {
      print(0);
      continue;
    }
    let pos = -1;
    let neg = 1;
    let bad = false;
    for (let i = 0; i + 1 < n; i++) {
      const d = a[i + 1] - a[i];
      if (d >= 0) {
        if (pos === -1) pos = d;
        else if (pos !== d) bad = true;
      } else {
        if (neg === 1) neg = d;
        else if (neg !== d) bad = true;
      }
    }
    if (bad) {
      print(-1);
      continue;
    }
    if (pos === -1 || neg === 1) {
      print(0);
      continue;
    }
    const m = pos - neg;
    if (mx >= m) {
      print(-1);
      continue;
    }
    print(m + ' ' + pos);
  }
}

solve();
printAll();
