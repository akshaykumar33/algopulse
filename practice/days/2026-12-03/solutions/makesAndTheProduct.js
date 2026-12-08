const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
  a.sort();
  const x = a[0], y = a[1], z = a[2];
  let cx = 0, cy = 0, cz = 0;
  for (let i = 0; i < n; i++) {
    if (a[i] === x) cx++;
    if (a[i] === y) cy++;
    if (a[i] === z) cz++;
  }
  let ans = 0;
  if (x === z) {
    ans = (cx * (cx - 1) * (cx - 2)) / 6;
  } else if (x === y) {
    ans = cz;
  } else if (y === z) {
    ans = (cy * (cy - 1)) / 2;
  } else {
    ans = cz;
  }
  console.log(ans);
}

solve();
