const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const isEvenPop = new Uint8Array(16);
for (let x = 0; x < 16; x++) {
  let c = 0;
  let v = x;
  while (v > 0) {
    c += v & 1;
    v >>= 1;
  }
  isEvenPop[x] = (c & 1) === 0 ? 1 : 0;
}

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = Number(data[ptr++]);
    const q = Number(data[ptr++]);
    const a = new Uint8Array(n);
    let even = 0;
    for (let i = 0; i < n; i++) {
      const v = Number(data[ptr++]);
      a[i] = isEvenPop[v];
      even += a[i];
    }
    const row = new Int32Array(q + 1);
    row[0] = even;
    for (let i = 1; i <= q; i++) {
      const p = Number(data[ptr++]) - 1;
      const x = Number(data[ptr++]);
      const nv = isEvenPop[x];
      even += nv - a[p];
      a[p] = nv;
      row[i] = even;
    }
    out.push(row.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
