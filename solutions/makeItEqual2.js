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
    const k = nextInt();
    const a = new Array(n);
    const b = new Array(n);
    for (let i = 0; i < n; i++) {
      const r = nextInt() % k;
      a[i] = r < k - r ? r : k - r;
    }
    for (let i = 0; i < n; i++) {
      const r = nextInt() % k;
      b[i] = r < k - r ? r : k - r;
    }
    a.sort((x, y) => x - y);
    b.sort((x, y) => x - y);
    let ok = true;
    for (let i = 0; i < n; i++) {
      if (a[i] !== b[i]) {
        ok = false;
        break;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
