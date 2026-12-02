const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(tokens[ptr++], 10);
const readBigInt = () => BigInt(tokens[ptr++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens.length === 0 || tokens[0] === '') return;
  const q = readInt();
  const s = new Set([0n]);
  const last = new Map();
  for (let i = 0; i < q; i++) {
    const op = tokens[ptr++];
    const val = readBigInt();
    if (op === '+') {
      s.add(val);
    } else {
      let cur = last.get(val);
      if (cur === undefined) cur = val;
      while (s.has(cur)) {
        cur += val;
      }
      last.set(val, cur);
      print(cur.toString());
    }
  }
}

solve();
printAll();
