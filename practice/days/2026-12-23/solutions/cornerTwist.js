const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => Number(data[ptr++]);
const nextStr = () => data[ptr++];

const out = [];
function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const rowA = new Int32Array(n);
    const colA = new Int32Array(m);
    const rowB = new Int32Array(n);
    const colB = new Int32Array(m);
    for (let i = 0; i < n; i++) {
      const s = nextStr();
      for (let j = 0; j < m; j++) {
        const v = s.charCodeAt(j) - 48;
        rowA[i] += v;
        colA[j] += v;
      }
    }
    for (let i = 0; i < n; i++) {
      const s = nextStr();
      for (let j = 0; j < m; j++) {
        const v = s.charCodeAt(j) - 48;
        rowB[i] += v;
        colB[j] += v;
      }
    }
    let ok = true;
    for (let i = 0; i < n; i++) {
      if (rowA[i] % 3 !== rowB[i] % 3) {
        ok = false;
        break;
      }
    }
    if (ok) {
      for (let j = 0; j < m; j++) {
        if (colA[j] % 3 !== colB[j] % 3) {
          ok = false;
          break;
        }
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
}

solve();
console.log(out.join('\n'));
