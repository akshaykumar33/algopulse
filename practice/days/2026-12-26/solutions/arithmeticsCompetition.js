const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const m = nextInt();
    const q = nextInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    const b = new Array(m);
    for (let i = 0; i < m; i++) b[i] = nextInt();
    a.sort((x, y) => y - x);
    b.sort((x, y) => y - x);
    const prefA = new Array(n + 1);
    prefA[0] = 0;
    for (let i = 0; i < n; i++) prefA[i + 1] = prefA[i] + a[i];
    const prefB = new Array(m + 1);
    prefB[0] = 0;
    for (let i = 0; i < m; i++) prefB[i + 1] = prefB[i] + b[i];
    const cntA = new Int32Array(n + m + 1);
    let ia = 0;
    let ib = 0;
    for (let k = 1; k <= n + m; k++) {
      if (ib >= m || (ia < n && a[ia] >= b[ib])) {
        ia++;
      } else {
        ib++;
      }
      cntA[k] = ia;
    }
    for (let i = 0; i < q; i++) {
      const x = nextInt();
      const y = nextInt();
      const z = nextInt();
      let takeA = cntA[z];
      const lo = z > y ? z - y : 0;
      const hi = z < x ? z : x;
      if (takeA < lo) takeA = lo;
      else if (takeA > hi) takeA = hi;
      print(prefA[takeA] + prefB[z - takeA]);
    }
  }
}

solve();
printAll();
