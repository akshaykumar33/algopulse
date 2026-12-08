const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function addBit(bit, idx, val, n) {
  for (; idx <= n; idx += idx & -idx) bit[idx] += val;
}

function queryBit(bit, idx) {
  let s = 0;
  for (; idx > 0; idx -= idx & -idx) s += bit[idx];
  return s;
}

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const q = parseInt(toks[ptr++], 10);
  const bitR = new Int32Array(n + 1);
  const bitC = new Int32Array(n + 1);
  const cntR = new Int32Array(n + 1);
  const cntC = new Int32Array(n + 1);
  const out = [];
  for (let i = 0; i < q; i++) {
    const tp = parseInt(toks[ptr++], 10);
    if (tp === 1) {
      const x = parseInt(toks[ptr++], 10);
      const y = parseInt(toks[ptr++], 10);
      if (cntR[x] === 0) addBit(bitR, x, 1, n);
      cntR[x]++;
      if (cntC[y] === 0) addBit(bitC, y, 1, n);
      cntC[y]++;
    } else if (tp === 2) {
      const x = parseInt(toks[ptr++], 10);
      const y = parseInt(toks[ptr++], 10);
      cntR[x]--;
      if (cntR[x] === 0) addBit(bitR, x, -1, n);
      cntC[y]--;
      if (cntC[y] === 0) addBit(bitC, y, -1, n);
    } else {
      const x1 = parseInt(toks[ptr++], 10);
      const y1 = parseInt(toks[ptr++], 10);
      const x2 = parseInt(toks[ptr++], 10);
      const y2 = parseInt(toks[ptr++], 10);
      const fullR = queryBit(bitR, x2) - queryBit(bitR, x1 - 1) === x2 - x1 + 1;
      const fullC = queryBit(bitC, y2) - queryBit(bitC, y1 - 1) === y2 - y1 + 1;
      out.push(fullR || fullC ? 'Yes' : 'No');
    }
  }
  console.log(out.join('\n'));
}

solve();
