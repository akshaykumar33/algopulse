const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(data[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const f = new Int32Array(n);
    const p = new Int32Array(n);
    let allSame = true;
    const bad = [];
    for (let i = 0; i < n; i++) {
      const a = readInt();
      f[i] = n + 1 - a;
      if (f[i] !== f[0]) allSame = false;
      p[i] = i + 1;
      if (p[i] === f[i]) bad.push(i);
    }
    if (allSame) {
      print(-1);
      continue;
    }
    if (bad.length >= 2) {
      const firstVal = p[bad[0]];
      for (let i = 0; i < bad.length - 1; i++) {
        p[bad[i]] = p[bad[i + 1]];
      }
      p[bad[bad.length - 1]] = firstVal;
    } else if (bad.length === 1) {
      const b = bad[0];
      for (let j = 0; j < n; j++) {
        if (j !== b && f[j] !== p[b]) {
          const tmp = p[b];
          p[b] = p[j];
          p[j] = tmp;
          break;
        }
      }
    }
    print(p.join(' '));
  }
}

solve();
printAll();
