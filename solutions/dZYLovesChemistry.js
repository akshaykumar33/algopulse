const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const m = +data[ptr++];
const parent = new Int32Array(n + 1);
for (let i = 1; i <= n; i++) parent[i] = i;
function find(x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}
let merges = 0;
for (let i = 0; i < m; i++) {
  const u = find(+data[ptr++]);
  const v = find(+data[ptr++]);
  if (u !== v) {
    parent[u] = v;
    merges++;
  }
}
console.log((1n << BigInt(merges)).toString());
