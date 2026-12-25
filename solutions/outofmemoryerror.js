const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const h = readInt();
    const orig = new Float64Array(n);
    const cur = new Float64Array(n);
    const lastVer = new Int32Array(n);
    for (let i = 0; i < n; i++) orig[i] = readInt();
    let ver = 1;
    for (let i = 0; i < m; i++) {
      const idx = readInt() - 1;
      const c = readInt();
      const base = lastVer[idx] === ver ? cur[idx] : orig[idx];
      const val = base + c;
      if (val > h) {
        ver++;
      } else {
        cur[idx] = val;
        lastVer[idx] = ver;
      }
    }
    const res = new Array(n);
    for (let i = 0; i < n; i++) {
      res[i] = lastVer[i] === ver ? cur[i] : orig[i];
    }
    print(res.join(' '));
  }
}

solve();
printAll();
