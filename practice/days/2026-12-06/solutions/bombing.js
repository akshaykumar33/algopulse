const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
ptr++;
const m = +data[ptr++];
const type = new Uint8Array(m);
const arg1 = new Int32Array(m);
const arg2 = new Int32Array(m);
const sysL = new Int32Array(m + 1);
const sysR = new Int32Array(m + 1);
let sysCnt = 0;
const raw = new Int32Array(m * 2);
let rLen = 0;
for (let i = 0; i < m; i++) {
  const op = data[ptr++];
  if (op === 'P') {
    const u = +data[ptr++];
    const v = +data[ptr++];
    type[i] = 1;
    arg1[i] = u;
    arg2[i] = v;
    sysCnt++;
    sysL[sysCnt] = u;
    sysR[sysCnt] = v;
    raw[rLen++] = u;
    raw[rLen++] = v + 1;
  } else if (op === 'M') {
    const idx = +data[ptr++];
    const d = +data[ptr++];
    type[i] = 2;
    arg1[i] = idx;
    arg2[i] = d;
    sysL[idx] += d;
    sysR[idx] += d;
    raw[rLen++] = sysL[idx];
    raw[rLen++] = sysR[idx] + 1;
  } else {
    const x = +data[ptr++];
    type[i] = 3;
    arg1[i] = x;
    raw[rLen++] = x;
  }
}
const coords = raw.subarray(0, rLen);
coords.sort();
let uLen = 0;
for (let i = 0; i < rLen; i++) {
  if (i === 0 || coords[i] !== coords[i - 1]) coords[uLen++] = coords[i];
}
function idxOf(val) {
  let lo = 0, hi = uLen - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    const cv = coords[mid];
    if (cv === val) return mid + 1;
    if (cv < val) lo = mid + 1;
    else hi = mid - 1;
  }
  return 0;
}
const bit = new Int32Array(uLen + 2);
function add(i, delta) {
  for (; i <= uLen + 1; i += i & -i) bit[i] += delta;
}
function query(i) {
  let s = 0;
  for (; i > 0; i -= i & -i) s += bit[i];
  return s;
}
sysCnt = 0;
const out = [];
for (let i = 0; i < m; i++) {
  if (type[i] === 1) {
    const u = arg1[i];
    const v = arg2[i];
    sysCnt++;
    sysL[sysCnt] = u;
    sysR[sysCnt] = v;
    add(idxOf(u), 1);
    add(idxOf(v + 1), -1);
  } else if (type[i] === 2) {
    const id = arg1[i];
    const d = arg2[i];
    add(idxOf(sysL[id]), -1);
    add(idxOf(sysR[id] + 1), 1);
    sysL[id] += d;
    sysR[id] += d;
    add(idxOf(sysL[id]), 1);
    add(idxOf(sysR[id] + 1), -1);
  } else {
    out.push(query(idxOf(arg1[i])));
  }
}
console.log(out.join('\n'));
