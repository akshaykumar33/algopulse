const fs = require('fs');
const MAX = 1000000;
const g = new Uint8Array(MAX + 1);
for (let i = 1; i <= 9; i++) g[i] = i;
for (let i = 10; i <= MAX; i++) {
  let prod = 1;
  let x = i;
  while (x > 0) {
    const d = x % 10;
    if (d > 0) prod *= d;
    x = (x / 10) | 0;
  }
  g[i] = g[prod];
}
const pref = Array.from({ length: 10 }, () => new Int32Array(MAX + 1));
for (let k = 1; k <= 9; k++) {
  const pk = pref[k];
  for (let i = 1; i <= MAX; i++) {
    pk[i] = pk[i - 1] + (g[i] === k ? 1 : 0);
  }
}
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const q = +data[ptr++];
const out = new Array(q);
for (let i = 0; i < q; i++) {
  const l = +data[ptr++];
  const r = +data[ptr++];
  const k = +data[ptr++];
  out[i] = pref[k][r] - pref[k][l - 1];
}
console.log(out.join('\n'));
