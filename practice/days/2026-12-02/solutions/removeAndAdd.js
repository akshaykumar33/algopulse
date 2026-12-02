const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readInt = () => parseInt(tokens[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const last = new Map();
    let l = 0;
    let ans = n - 1;
    for (let r = 0; r < n; r++) {
      const val = readInt();
      const prev = last.get(val);
      if (prev !== undefined && prev >= l) l = prev + 1;
      last.set(val, r);
      const remL = l;
      const remR = n - 1 - r;
      const cost = remL + remR + (remL < remR ? remL : remR);
      if (cost < ans) ans = cost;
    }
    print(ans);
  }
}

solve();
printAll();
