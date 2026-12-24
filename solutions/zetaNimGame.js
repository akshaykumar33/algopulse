const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);

const MAXS = 2012;
const rowOff = new Int32Array(MAXS + 1);
for (let s = 1; s <= MAXS; s++) rowOff[s] = rowOff[s - 1] + s;
const g = new Uint16Array(rowOff[MAXS] + MAXS + 1);
const seen = new Int32Array(MAXS + 2);

for (let s = 1; s <= MAXS; s++) {
  const base = rowOff[s];
  let mex = 0;
  for (let r = 1; r <= s; r++) {
    const rem = s - r;
    const val = rem === 0 ? 0 : g[rowOff[rem] + (r < rem ? r : rem)];
    seen[val] = s;
    while (seen[mex] === s) mex++;
    g[base + r] = mex;
  }
}

const output = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    let xr = 0;
    for (let i = 0; i < n; i++) {
      const a = readInt();
      xr ^= g[rowOff[a] + (k < a ? k : a)];
    }
    output.push(xr !== 0 ? 'Nancy' : 'Zeta');
  }
}

solve();
console.log(output.join('\n'));
