const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const lo = new Int32Array(n);
  const hi = new Int32Array(n);
  const ord = new Array(n);
  for (let i = 0; i < n; i++) {
    const v = BigInt(tokens[ptr++]);
    lo[i] = Number(v & 0x3fffffffn);
    hi[i] = Number(v >> 30n);
    ord[i] = i;
  }
  const b = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    b[i] = parseInt(tokens[ptr++], 10);
  }
  ord.sort((x, y) => (hi[x] - hi[y]) || (lo[x] - lo[y]));
  const dLo = new Int32Array(n);
  const dHi = new Int32Array(n);
  let dc = 0;
  for (let i = 0; i < n; ) {
    let j = i + 1;
    const li = lo[ord[i]];
    const hii = hi[ord[i]];
    while (j < n && lo[ord[j]] === li && hi[ord[j]] === hii) j++;
    if (j - i >= 2) {
      dLo[dc] = li;
      dHi[dc] = hii;
      dc++;
    }
    i = j;
  }
  if (dc === 0) {
    console.log(0);
    return;
  }
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const li = lo[i];
    const hii = hi[i];
    for (let j = 0; j < dc; j++) {
      if ((li & dLo[j]) === li && (hii & dHi[j]) === hii) {
        ans += b[i];
        break;
      }
    }
  }
  console.log(ans);
}

solve();
