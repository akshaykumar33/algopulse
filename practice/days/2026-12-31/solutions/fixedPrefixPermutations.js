const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const perms = new Array(n);
    const sets = new Array(m);
    for (let k = 0; k < m; k++) sets[k] = new Set();

    const inv = new Int32Array(m);
    for (let i = 0; i < n; i++) {
      const p = new Int32Array(m);
      for (let j = 0; j < m; j++) {
        const v = readInt() - 1;
        p[j] = v;
        inv[v] = j;
      }
      perms[i] = p;
      let key = 0;
      for (let j = 0; j < m; j++) {
        key = key * 10 + inv[j];
        sets[j].add(key);
      }
    }

    const res = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const p = perms[i];
      let key = 0;
      let best = 0;
      for (let j = 0; j < m; j++) {
        key = key * 10 + p[j];
        if (sets[j].has(key)) best = j + 1;
        else break;
      }
      res[i] = best;
    }
    print(res.join(' '));
  }
}

solve();
printAll();
