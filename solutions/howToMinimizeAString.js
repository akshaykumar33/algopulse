const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readLine = () => data[idx++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readLine();
    let best = s;
    for (let i = 0; i < n; i++) {
      const ch = s[i];
      const rem = s.slice(0, i) + s.slice(i + 1);
      for (let j = 0; j < n; j++) {
        const cand = rem.slice(0, j) + ch + rem.slice(j);
        if (cand < best) best = cand;
      }
    }
    print(best);
  }
}

solve();
printAll();
