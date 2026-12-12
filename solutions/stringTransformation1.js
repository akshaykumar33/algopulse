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
  const par = new Int32Array(20);
  const find = (x) => {
    let r = x;
    while (par[r] !== r) r = par[r];
    while (par[x] !== r) {
      const nx = par[x];
      par[x] = r;
      x = nx;
    }
    return r;
  };
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const a = readStr();
    const b = readStr();
    for (let i = 0; i < 20; i++) par[i] = i;
    let ok = true;
    let comp = 20;
    for (let i = 0; i < n; i++) {
      const ca = a.charCodeAt(i) - 97;
      const cb = b.charCodeAt(i) - 97;
      if (ca > cb) {
        ok = false;
        break;
      }
      if (ca < cb) {
        const ra = find(ca);
        const rb = find(cb);
        if (ra !== rb) {
          par[ra] = rb;
          comp--;
        }
      }
    }
    print(ok ? 20 - comp : -1);
  }
}

solve();
printAll();
