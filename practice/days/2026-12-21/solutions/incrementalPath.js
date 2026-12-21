'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

function readToken() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  const start = pos;
  while (pos < len && data.charCodeAt(pos) > 32) pos++;
  return data.slice(start, pos);
}

const out = [];
const T = readInt();
for (let tc = 0; tc < T; tc++) {
  const n = readInt();
  const m = readInt();
  const s = readToken();
  const a = new Int32Array(m);
  for (let i = 0; i < m; i++) a[i] = readInt();

  const added = [];
  let ai = 0;
  let cur = 1;
  for (let i = 0; i < n; i++) {
    if (i > 0 && s.charCodeAt(i - 1) === 66) {
      cur++;
      while (ai < m && a[ai] < cur) ai++;
      while (ai < m && a[ai] === cur) {
        cur++;
        ai++;
      }
    }
    if (s.charCodeAt(i) === 66) {
      cur++;
      while (ai < m && a[ai] < cur) ai++;
      while (ai < m && a[ai] === cur) {
        cur++;
        ai++;
      }
    } else {
      cur++;
    }
    added.push(cur);
  }

  const res = [];
  let i = 0;
  let j = 0;
  while (i < m && j < added.length) {
    if (a[i] < added[j]) {
      res.push(a[i++]);
    } else if (a[i] > added[j]) {
      res.push(added[j++]);
    } else {
      res.push(a[i]);
      i++;
      j++;
    }
  }
  while (i < m) res.push(a[i++]);
  while (j < added.length) res.push(added[j++]);

  out.push(res.length);
  out.push(res.join(' '));
}
process.stdout.write(out.join('\n') + '\n');
