const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const c = new Int32Array(n);
  let s = 0;
  for (let i = 0; i < n; i++) {
    c[i] = parseInt(toks[ptr++], 10);
    s += c[i];
  }
  const rowOf = new Int32Array(s);
  const colOf = new Int32Array(s);
  const arr = new Int32Array(s);
  const pos = new Int32Array(s + 1);
  let idx = 0;
  for (let r = 0; r < n; r++) {
    for (let j = 0; j < c[r]; j++) {
      rowOf[idx] = r + 1;
      colOf[idx] = j + 1;
      const v = parseInt(toks[ptr++], 10);
      arr[idx] = v;
      pos[v] = idx;
      idx++;
    }
  }
  const swaps = [];
  for (let i = 0; i < s; i++) {
    const target = i + 1;
    if (arr[i] !== target) {
      const p = pos[target];
      const vHere = arr[i];
      arr[i] = target;
      arr[p] = vHere;
      pos[target] = i;
      pos[vHere] = p;
      swaps.push(rowOf[i] + ' ' + colOf[i] + ' ' + rowOf[p] + ' ' + colOf[p]);
    }
  }
  const out = [String(swaps.length)];
  for (let i = 0; i < swaps.length; i++) out.push(swaps[i]);
  console.log(out.join('\n'));
}

solve();
