'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let neg = false;
  if (pos < len && data.charCodeAt(pos) === 45) {
    neg = true;
    pos++;
  }
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return neg ? -res : res;
}

function heapPush(h, v) {
  h.push(v);
  let i = h.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (h[p] <= h[i]) break;
    const t = h[p];
    h[p] = h[i];
    h[i] = t;
    i = p;
  }
}

function heapPop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length > 0) {
    h[0] = last;
    let i = 0;
    const n = h.length;
    while (true) {
      let s = i;
      const l = (i << 1) + 1;
      const r = l + 1;
      if (l < n && h[l] < h[s]) s = l;
      if (r < n && h[r] < h[s]) s = r;
      if (s === i) break;
      const t = h[s];
      h[s] = h[i];
      h[i] = t;
      i = s;
    }
  }
  return top;
}

const out = [];
const T = readInt();
for (let tc = 0; tc < T; tc++) {
  const n = readInt();
  const m = readInt();
  const h = [];
  for (let i = 0; i < n; i++) heapPush(h, readInt());
  const b = new Int32Array(m);
  for (let i = 0; i < m; i++) b[i] = readInt();
  const up = [];
  const down = [];
  for (let i = 0; i < m; i++) {
    const c = readInt();
    if (c > 0) up.push([b[i], c]);
    else down.push(b[i]);
  }
  up.sort((x, y) => x[0] - y[0]);
  down.sort((x, y) => x - y);
  const dead = [];
  let ans = 0;
  for (let i = 0; i < up.length; i++) {
    const bi = up[i][0];
    const ci = up[i][1];
    while (h.length > 0 && h[0] < bi) {
      dead.push(heapPop(h));
    }
    if (h.length === 0) break;
    const x = heapPop(h);
    ans++;
    heapPush(h, x > ci ? x : ci);
  }
  while (h.length > 0) dead.push(heapPop(h));
  dead.sort((x, y) => x - y);
  let di = 0;
  for (let i = 0; i < down.length; i++) {
    const bi = down[i];
    while (di < dead.length && dead[di] < bi) di++;
    if (di === dead.length) break;
    ans++;
    di++;
  }
  out.push(ans);
}
process.stdout.write(out.join('\n') + '\n');
