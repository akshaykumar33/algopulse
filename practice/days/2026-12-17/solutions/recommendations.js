'use strict';
const fs = require('fs');
function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt();
  const a = new Int32Array(n);
  const t = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = nextInt();
  for (let i = 0; i < n; i++) t[i] = nextInt();
  const items = new Array(n);
  for (let i = 0; i < n; i++) items[i] = [a[i], t[i]];
  items.sort((x, y) => x[0] - y[0]);
  const heap = [];
  const push = (v) => {
    heap.push(v);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] >= heap[i]) break;
      const tmp = heap[p]; heap[p] = heap[i]; heap[i] = tmp;
      i = p;
    }};
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      const l = heap.length;
      while (true) {
        let a1 = 2 * i + 1, a2 = 2 * i + 2, mx = i;
        if (a1 < l && heap[a1] > heap[mx]) mx = a1;
        if (a2 < l && heap[a2] > heap[mx]) mx = a2;
        if (mx === i) break;
        const tmp = heap[i]; heap[i] = heap[mx]; heap[mx] = tmp;
        i = mx;
      }
    }
    return top;};
  let sumT = 0;
  let ans = 0;
  let curA = 0;
  let idx = 0;
  while (idx < n || heap.length > 0) {
    if (heap.length === 0) curA = items[idx][0];
    while (idx < n && items[idx][0] === curA) {
      push(items[idx][1]);
      sumT += items[idx][1];
      idx++;
    }
    sumT -= pop();
    ans += sumT;
    curA++;
  }
  console.log(ans);
}
solve();
