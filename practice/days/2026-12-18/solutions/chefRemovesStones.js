'use strict';
const fs = require('fs');
function solve() {
  const nums = fs.readFileSync(0, 'utf8').match(/-?\d+/g);
  if (!nums || nums.length === 0) return;
  let ptr = 0;
  const T = parseInt(nums[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(nums[ptr++], 10);
    const parent = new Int32Array(n);
    for (let i = 0; i < n; i++) parent[i] = i;
    function find(x) {
      while (parent[x] !== x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
      }
      return x;
    }
    let comps = n;
    const rows = new Map();
    const cols = new Map();
    for (let i = 0; i < n; i++) {
      const x = parseInt(nums[ptr++], 10);
      const y = parseInt(nums[ptr++], 10);
      if (rows.has(x)) {
        const ra = find(i), rb = find(rows.get(x));
        if (ra !== rb) { parent[ra] = rb; comps--; }
      } else rows.set(x, i);
      if (cols.has(y)) {
        const ra = find(i), rb = find(cols.get(y));
        if (ra !== rb) { parent[ra] = rb; comps--; }
      } else cols.set(y, i);
    }
    out.push(n - comps);
  }
  console.log(out.join('\n'));
}
solve();

