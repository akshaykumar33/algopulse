const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const readStr = () => tokens[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const row0 = readStr();
    const col0 = readStr();
    const m = row0.length;
    const n = col0.length;
    const q = readInt();

    const r1 = new Uint8Array(m + 1);
    const r2 = new Uint8Array(m + 1);
    const c1 = new Uint8Array(n + 1);
    const c2 = new Uint8Array(n + 1);

    let prev = col0.charCodeAt(0) === 49 ? 1 : 0;
    for (let j = 1; j <= m; j++) {
      const up = row0.charCodeAt(j - 1) === 49 ? 1 : 0;
      const cur = (up === 0 || prev === 0) ? 1 : 0;
      r1[j] = cur;
      prev = cur;
    }

    prev = row0.charCodeAt(0) === 49 ? 1 : 0;
    for (let i = 1; i <= n; i++) {
      const left = col0.charCodeAt(i - 1) === 49 ? 1 : 0;
      const cur = (left === 0 || prev === 0) ? 1 : 0;
      c1[i] = cur;
      prev = cur;
    }

    if (n >= 2) {
      prev = col0.charCodeAt(1) === 49 ? 1 : 0;
      for (let j = 1; j <= m; j++) {
        const up = r1[j];
        const cur = (up === 0 || prev === 0) ? 1 : 0;
        r2[j] = cur;
        prev = cur;
      }
    }

    if (m >= 2) {
      prev = row0.charCodeAt(1) === 49 ? 1 : 0;
      for (let i = 1; i <= n; i++) {
        const left = c1[i];
        const cur = (left === 0 || prev === 0) ? 1 : 0;
        c2[i] = cur;
        prev = cur;
      }
    }

    const res = new Array(q);
    for (let i = 0; i < q; i++) {
      const x = readInt();
      const y = readInt();
      if (x === 1) {
        res[i] = r1[y];
      } else if (y === 1) {
        res[i] = c1[x];
      } else if (x >= y) {
        res[i] = c2[x - y + 2];
      } else {
        res[i] = r2[y - x + 2];
      }
    }
    print(res.join(''));
  }
}

solve();
printAll();
