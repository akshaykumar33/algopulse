const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = new Array(T);
  const minRow = new Int32Array(10);
  const maxRow = new Int32Array(10);
  const minCol = new Int32Array(10);
  const maxCol = new Int32Array(10);
  const minR = new Int32Array(20005);
  const maxR = new Int32Array(20005);
  const minC = new Int32Array(20005);
  const maxC = new Int32Array(20005);
  const res = new Int32Array(10);

  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    for (let d = 0; d < 10; d++) {
      minRow[d] = n;
      maxRow[d] = -1;
      minCol[d] = n;
      maxCol[d] = -1;
      const off = d * n;
      for (let k = 0; k < n; k++) {
        minR[off + k] = n;
        maxR[off + k] = -1;
        minC[off + k] = n;
        maxC[off + k] = -1;
      }
    }

    for (let r = 0; r < n; r++) {
      const row = tokens[ptr++];
      for (let c = 0; c < n; c++) {
        const d = row.charCodeAt(c) - 48;
        if (r < minRow[d]) minRow[d] = r;
        if (r > maxRow[d]) maxRow[d] = r;
        if (c < minCol[d]) minCol[d] = c;
        if (c > maxCol[d]) maxCol[d] = c;
        const off = d * n;
        if (c < minC[off + r]) minC[off + r] = c;
        if (c > maxC[off + r]) maxC[off + r] = c;
        if (r < minR[off + c]) minR[off + c] = r;
        if (r > maxR[off + c]) maxR[off + c] = r;
      }
    }

    for (let d = 0; d < 10; d++) {
      if (maxRow[d] === -1) {
        res[d] = 0;
        continue;
      }
      let best = 0;
      const off = d * n;
      const mnR = minRow[d];
      const mxR = maxRow[d];
      const mnC = minCol[d];
      const mxC = maxCol[d];
      for (let r = 0; r < n; r++) {
        const c0 = minC[off + r];
        const c1 = maxC[off + r];
        if (c0 <= c1) {
          const h1 = r > n - 1 - r ? r : n - 1 - r;
          const v1 = (c1 - c0) * h1;
          if (v1 > best) best = v1;
          const w0 = c0 > n - 1 - c0 ? c0 : n - 1 - c0;
          const w1 = c1 > n - 1 - c1 ? c1 : n - 1 - c1;
          const maxW = w0 > w1 ? w0 : w1;
          const ha = r - mnR;
          const hb = mxR - r;
          const maxH = ha > hb ? ha : hb;
          const v2 = maxW * maxH;
          if (v2 > best) best = v2;
        }
      }
      for (let c = 0; c < n; c++) {
        const r0 = minR[off + c];
        const r1 = maxR[off + c];
        if (r0 <= r1) {
          const w1 = c > n - 1 - c ? c : n - 1 - c;
          const v1 = (r1 - r0) * w1;
          if (v1 > best) best = v1;
          const h0 = r0 > n - 1 - r0 ? r0 : n - 1 - r0;
          const h1 = r1 > n - 1 - r1 ? r1 : n - 1 - r1;
          const maxH = h0 > h1 ? h0 : h1;
          const wa = c - mnC;
          const wb = mxC - c;
          const maxW = wa > wb ? wa : wb;
          const v2 = maxH * maxW;
          if (v2 > best) best = v2;
        }
      }
      res[d] = best;
    }
    out[tc] = res.join(' ');
  }
  console.log(out.join('\n'));
}

solve();
