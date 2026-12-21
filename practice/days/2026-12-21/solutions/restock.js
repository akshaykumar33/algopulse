'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const nextInt = () => Number(data[ptr++]);

const INF = 1e15;

function solve() {
  const t = nextInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const d = nextInt();
    const tr = nextInt();
    const tcPos = nextInt();
    const total = n * m;
    const w = new Float64Array(total);
    for (let i = 0; i < total; i++) w[i] = nextInt();
    if (tr === 0 && tcPos === 0) {
      out[tc] = w[0];
      continue;
    }
    const maxDist = tr * tr + tcPos * tcPos;
    const cells = [];
    for (let y = 0; y < n; y++) {
      const y2 = y * y;
      if (y2 > maxDist) break;
      for (let x = 0; x < m; x++) {
        const d2 = y2 + x * x;
        if (d2 > maxDist) break;
        if (d2 > 0) cells.push(d2 * 262144 + (y << 9) + x);
      }
    }
    cells.sort((a, b) => a - b);

    let szR = 1;
    while (szR < n) szR <<= 1;
    let szC = 1;
    while (szC < m) szC <<= 1;
    const stride = szC << 1;
    const tree = new Float64Array((szR << 1) * stride);
    tree.fill(INF);

    function update(r, c, val) {
      let i = r + szR;
      const jc = c + szC;
      while (i >= 1) {
        const rowOff = i * stride;
        let j = jc;
        if (i === r + szR) {
          tree[rowOff + j] = val;
        } else {
          const left = tree[(i << 1) * stride + j];
          const right = tree[((i << 1) | 1) * stride + j];
          tree[rowOff + j] = left < right ? left : right;
        }
        j >>= 1;
        while (j >= 1) {
          const a = tree[rowOff + (j << 1)];
          const b = tree[rowOff + ((j << 1) | 1)];
          tree[rowOff + j] = a < b ? a : b;
          j >>= 1;
        }
        i >>= 1;
      }
    }

    function queryRow(rowOff, c1, c2) {
      let res = INF;
      let l = c1 + szC;
      let r = c2 + szC;
      while (l <= r) {
        if ((l & 1) === 1) {
          const v = tree[rowOff + l];
          if (v < res) res = v;
          l++;
        }
        if ((r & 1) === 0) {
          const v = tree[rowOff + r];
          if (v < res) res = v;
          r--;
        }
        l >>= 1;
        r >>= 1;
      }
      return res;
    }

    function query(r1, r2, c1, c2) {
      let res = INF;
      let l = r1 + szR;
      let r = r2 + szR;
      while (l <= r) {
        if ((l & 1) === 1) {
          const v = queryRow(l * stride, c1, c2);
          if (v < res) res = v;
          l++;
        }
        if ((r & 1) === 0) {
          const v = queryRow(r * stride, c1, c2);
          if (v < res) res = v;
          r--;
        }
        l >>= 1;
        r >>= 1;
      }
      return res;
    }

    update(0, 0, w[0]);

    let ans = INF;
    let idx = 0;
    const clen = cells.length;
    const batchY = new Int32Array(clen);
    const batchX = new Int32Array(clen);
    const batchV = new Float64Array(clen);

    while (idx < clen) {
      const curD = Math.floor(cells[idx] / 262144);
      let bsz = 0;
      while (idx < clen && Math.floor(cells[idx] / 262144) === curD) {
        const code = cells[idx] % 262144;
        const y = code >> 9;
        const x = code & 511;
        const r1 = y - d > 0 ? y - d : 0;
        const r2 = y + d < n - 1 ? y + d : n - 1;
        const c1 = x - d > 0 ? x - d : 0;
        const c2 = x + d < m - 1 ? x + d : m - 1;
        const mn = query(r1, r2, c1, c2);
        const val = mn < INF ? mn + w[y * m + x] : INF;
        batchY[bsz] = y;
        batchX[bsz] = x;
        batchV[bsz] = val;
        bsz++;
        if (y === tr && x === tcPos) ans = val;
        idx++;
      }
      for (let k = 0; k < bsz; k++) {
        if (batchV[k] < INF) update(batchY[k], batchX[k], batchV[k]);
      }
    }
    out[tc] = ans;
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
