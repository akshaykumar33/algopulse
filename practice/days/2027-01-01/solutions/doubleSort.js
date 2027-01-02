const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = readIntArray();
    const b = readIntArray();
    const idx = new Array(n);
    for (let i = 0; i < n; i++) idx[i] = i;
    idx.sort((i, j) => (a[i] !== a[j] ? a[i] - a[j] : b[i] - b[j]));
    let ok = true;
    for (let i = 1; i < n; i++) {
      if (b[idx[i]] < b[idx[i - 1]]) {
        ok = false;
        break;
      }
    }
    if (!ok) {
      print('-1');
      continue;
    }
    const pos = new Array(n);
    const cur = new Array(n);
    for (let i = 0; i < n; i++) {
      cur[i] = i;
      pos[i] = i;
    }
    const ops = [];
    for (let i = 0; i < n; i++) {
      const target = idx[i];
      if (cur[i] !== target) {
        const j = pos[target];
        const u = cur[i];
        cur[i] = target;
        cur[j] = u;
        pos[target] = i;
        pos[u] = j;
        ops.push(`${i + 1} ${j + 1}`);
      }
    }
    print(ops.length);
    for (let i = 0; i < ops.length; i++) {
      print(ops[i]);
    }
  }
}

solve();
printAll();
