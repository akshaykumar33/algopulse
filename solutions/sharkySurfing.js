const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
function pushHeap(h, v) {
  h.push(v);
  let i = h.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (h[p] >= h[i]) break;
    const tmp = h[p]; h[p] = h[i]; h[i] = tmp;
    i = p;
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
      let best = i;
      const l = (i << 1) + 1;
      const r = l + 1;
      if (l < len && h[l] > h[best]) best = l;
      if (r < len && h[r] > h[best]) best = r;
      if (best === i) break;
      const tmp = h[i]; h[i] = h[best]; h[best] = tmp;
      i = best;
    }
  }
  return top;
}
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const m = +data[ptr++];
  ptr++;
  const hl = new Int32Array(n);
  const hr = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    hl[i] = +data[ptr++];
    hr[i] = +data[ptr++];
  }
  const px = new Int32Array(m);
  const pv = new Int32Array(m);
  for (let i = 0; i < m; i++) {
    px[i] = +data[ptr++];
    pv[i] = +data[ptr++];
  }
  let p = 1;
  let j = 0;
  let cnt = 0;
  const heap = [];
  let ok = true;
  for (let i = 0; i < n; i++) {
    const l = hl[i];
    const r = hr[i];
    while (j < m && px[j] < l) {
      pushHeap(heap, pv[j]);
      j++;
    }
    const need = r - l + 2;
    while (p < need && heap.length > 0) {
      p += popHeap(heap);
      cnt++;
    }
    if (p < need) {
      ok = false;
      break;
    }
  }
  out.push(ok ? cnt : -1);
}
console.log(out.join('\n'));
