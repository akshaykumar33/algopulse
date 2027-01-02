const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readStringArray = () => readLine().trim().split(/\s+/);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const n = readInt();
  const owners = new Map();
  for (let i = 0; i < n; i++) {
    const parts = readStringArray();
    const user = parts[0];
    const f = parseInt(parts[1], 10);
    for (let j = 0; j < f; j++) {
      const p = readLine().trim();
      let s = owners.get(p);
      if (!s) {
        s = new Set();
        owners.set(p, s);
      }
      s.add(user);
    }
  }
  const ans = [];
  for (const [p, s] of owners) {
    if (s.size >= 2) ans.push(p);
  }
  print(ans.length);
  for (let i = 0; i < ans.length; i++) print(ans[i]);
}

solve();
printAll();
