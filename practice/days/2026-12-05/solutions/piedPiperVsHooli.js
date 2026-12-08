const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function pushHeap(h, val) {
  let i = h.length;
  h.push(val);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (h[p] < h[i]) {
      const t = h[p]; h[p] = h[i]; h[i] = t;
      i = p;
    } else break;
  }
}

function popHeap(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length > 0) {
    h[0] = last;
    let i = 0;
    const len = h.length;
    while (true) {
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      let b = i;
      if (l < len && h[l] > h[b]) b = l;
      if (r < len && h[r] > h[b]) b = r;
      if (b === i) break;
      const t = h[i]; h[i] = h[b]; h[b] = t;
      i = b;
    }
  }
  return top;
}

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const a = BigInt(toks[ptr++]);
    const b = BigInt(toks[ptr++]);
    const x = BigInt(toks[ptr++]);
    const y = BigInt(toks[ptr++]);
    const z = BigInt(toks[ptr++]);
    const h = [];
    for (let i = 0; i < n; i++) {
      const c = parseInt(toks[ptr++], 10);
      if (c > 0) pushHeap(h, c);
    }
    const dh = (z - b + y - 1n) / y;
    let curA = a + (dh - 1n) * x;
    let ops = 0;
    while (curA < z && h.length > 0) {
      const c = popHeap(h);
      curA += BigInt(c);
      ops++;
      const nxt = c >> 1;
      if (nxt > 0) pushHeap(h, nxt);
    }
    out.push(curA >= z ? String(ops) : 'RIP');
  }
  console.log(out.join('\n'));
}

solve();
