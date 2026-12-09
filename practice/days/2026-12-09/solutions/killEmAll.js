const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const q = +data[ptr++];
  const out = [];
  for (let tc = 0; tc < q; tc++) {
    const n = +data[ptr++];
    const r = +data[ptr++];
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) arr[i] = +data[ptr++];
    arr.sort();
    let shots = 0;
    let last = -1;
    for (let i = n - 1; i >= 0; i--) {
      const v = arr[i];
      if (v === last) continue;
      last = v;
      if (v <= shots * r) break;
      shots++;
    }
    out.push(shots);
  }
  console.log(out.join('\n'));
}

solve();
