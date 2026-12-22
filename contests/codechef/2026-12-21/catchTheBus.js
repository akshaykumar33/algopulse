'use strict';
const fs = require('fs');

const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;
function readInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let num = 0;
  while (ptr < len && buf[ptr] > 32) {
    num = num * 10 + (buf[ptr++] - 48);
  }
  return num;
}

class MaxHeap {
  constructor() {
    this.s = [];
    this.t = [];
  }
  push(sad, cnt) {
    let i = this.s.length;
    this.s.push(sad);
    this.t.push(cnt);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.s[p] >= this.s[i]) break;
      let tmp = this.s[p]; this.s[p] = this.s[i]; this.s[i] = tmp;
      tmp = this.t[p]; this.t[p] = this.t[i]; this.t[i] = tmp;
      i = p;
    }
  }
  pop() {
    const n = this.s.length;
    if (n === 1) {
      this.s.pop();
      this.t.pop();
      return;
    }
    this.s[0] = this.s.pop();
    this.t[0] = this.t.pop();
    const m = n - 1;
    let i = 0;
    while (true) {
      let l = (i << 1) + 1;
      let r = l + 1;
      let best = i;
      if (l < m && this.s[l] > this.s[best]) best = l;
      if (r < m && this.s[r] > this.s[best]) best = r;
      if (best === i) break;
      let tmp = this.s[best]; this.s[best] = this.s[i]; this.s[i] = tmp;
      tmp = this.t[best]; this.t[best] = this.t[i]; this.t[i] = tmp;
      i = best;
    }
  }
}

const out = [];
const T = readInt();
for (let tc = 0; tc < T; tc++) {
  const n = readInt();
  const d = readInt();
  const head = new Int32Array(d + 1).fill(-1);
  const nxt = new Int32Array(n);
  const cntArr = new Int32Array(n);
  const sadArr = new Int32Array(n);
  let totalSad = 0;
  for (let i = 0; i < n; i++) {
    const di = readInt();
    const ti = readInt();
    const si = readInt();
    cntArr[i] = ti;
    sadArr[i] = si;
    nxt[i] = head[di];
    head[di] = i;
    totalSad += ti * si;
  }

  const pq = new MaxHeap();
  let saved = 0;
  for (let day = 1; day <= d; day++) {
    for (let e = head[day]; e !== -1; e = nxt[e]) {
      pq.push(sadArr[e], cntArr[e]);
    }
    if (pq.s.length > 0) {
      saved += pq.s[0];
      pq.t[0]--;
      if (pq.t[0] === 0) pq.pop();
    }
  }
  out.push(totalSad - saved);
}

console.log(out.join('\n'));
