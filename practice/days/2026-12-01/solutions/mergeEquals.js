'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let ptr = 0;

  function readInt() {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    let res = 0;
    while (ptr < len && buf[ptr] > 32) {
      res = res * 10 + (buf[ptr] - 48);
      ptr++;
    }
    return res;
  }

  const n = readInt();
  const heapVal = new Float64Array(n + 5);
  const heapIdx = new Int32Array(n + 5);
  let hSize = 0;

  function push(v, idx) {
    let i = hSize++;
    while (i > 0) {
      const p = (i - 1) >> 1;
      const pv = heapVal[p];
      const pi = heapIdx[p];
      if (v < pv || (v === pv && idx < pi)) {
        heapVal[i] = pv;
        heapIdx[i] = pi;
        i = p;
      } else {
        break;
      }
    }
    heapVal[i] = v;
    heapIdx[i] = idx;
  }

  function pop() {
    const v = heapVal[0];
    const idx = heapIdx[0];
    hSize--;
    if (hSize > 0) {
      const lv = heapVal[hSize];
      const li = heapIdx[hSize];
      let i = 0;
      while (true) {
        let l = (i << 1) + 1;
        if (l >= hSize) break;
        const r = l + 1;
        if (r < hSize && (heapVal[r] < heapVal[l] || (heapVal[r] === heapVal[l] && heapIdx[r] < heapIdx[l]))) {
          l = r;
        }
        if (heapVal[l] < lv || (heapVal[l] === lv && heapIdx[l] < li)) {
          heapVal[i] = heapVal[l];
          heapIdx[i] = heapIdx[l];
          i = l;
        } else {
          break;
        }
      }
      heapVal[i] = lv;
      heapIdx[i] = li;
    }
    return [v, idx];
  }

  for (let i = 0; i < n; i++) {
    push(readInt(), i);
  }

  const ans = new Float64Array(n);
  const alive = new Uint8Array(n);
  let k = 0;

  while (hSize > 0) {
    const top = pop();
    const v1 = top[0];
    const i1 = top[1];
    if (hSize > 0 && heapVal[0] === v1) {
      const nxt = pop();
      push(v1 * 2, nxt[1]);
    } else {
      ans[i1] = v1;
      alive[i1] = 1;
      k++;
    }
  }

  const res = [];
  for (let i = 0; i < n; i++) {
    if (alive[i]) res.push(ans[i]);
  }

  process.stdout.write(k + '\n' + res.join(' ') + '\n');
}

solve();
