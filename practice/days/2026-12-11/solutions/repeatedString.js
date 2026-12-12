'use strict';

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;

function readInt() {
  const n = input.length;
  while (pos < n && input.charCodeAt(pos) <= 32) pos++;
  if (pos >= n) return null;
  let sign = 1;
  if (input.charCodeAt(pos) === 45) {
    sign = -1;
    pos++;
  }
  let res = 0;
  while (pos < n) {
    const c = input.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res * sign;
}

function readToken() {
  const n = input.length;
  while (pos < n && input.charCodeAt(pos) <= 32) pos++;
  if (pos >= n) return '';
  const start = pos;
  while (pos < n && input.charCodeAt(pos) > 32) pos++;
  return input.slice(start, pos);
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAXS = 200005;
const next = new Int32Array(MAXS * 26);
const link = new Int32Array(MAXS);
const len = new Int32Array(MAXS);
const occ = new Int32Array(MAXS);
const cnt = new Int32Array(100005);
const order = new Int32Array(MAXS);

function solve() {
  while (true) {
    const l = readInt();
    const h = readInt();
    if (l === null || h === null || (l === 0 && h === 0)) break;
    const s = readToken();
    const n = s.length;
    let sz = 1;
    let last = 0;
    len[0] = 0;
    link[0] = -1;
    occ[0] = 0;
    next.fill(-1, 0, 26);
    for (let i = 0; i < n; i++) {
      const c = s.charCodeAt(i) - 97;
      const cur = sz++;
      len[cur] = len[last] + 1;
      occ[cur] = 1;
      link[cur] = 0;
      next.fill(-1, cur * 26, (cur + 1) * 26);
      let p = last;
      while (p !== -1 && next[p * 26 + c] === -1) {
        next[p * 26 + c] = cur;
        p = link[p];
      }
      if (p !== -1) {
        const q = next[p * 26 + c];
        if (len[p] + 1 === len[q]) {
          link[cur] = q;
        } else {
          const clone = sz++;
          len[clone] = len[p] + 1;
          link[clone] = link[q];
          occ[clone] = 0;
          next.copyWithin(clone * 26, q * 26, (q + 1) * 26);
          while (p !== -1 && next[p * 26 + c] === q) {
            next[p * 26 + c] = clone;
            p = link[p];
          }
          link[q] = clone;
          link[cur] = clone;
        }
      }
      last = cur;
    }
    cnt.fill(0, 0, n + 1);
    for (let i = 0; i < sz; i++) cnt[len[i]]++;
    for (let i = 1; i <= n; i++) cnt[i] += cnt[i - 1];
    for (let i = sz - 1; i >= 0; i--) order[--cnt[len[i]]] = i;
    for (let i = sz - 1; i >= 1; i--) {
      const v = order[i];
      if (link[v] !== -1) occ[link[v]] += occ[v];
    }
    let bestFreq = 0;
    let bestLen = 0;
    for (let v = 1; v < sz; v++) {
      const minL = len[link[v]] + 1;
      const maxL = len[v];
      const lo = minL > l ? minL : l;
      const hi = maxL < h ? maxL : h;
      if (lo <= hi) {
        const f = occ[v];
        if (f > bestFreq || (f === bestFreq && hi > bestLen)) {
          bestFreq = f;
          bestLen = hi;
        }
      }
    }
    print(`${bestFreq} ${bestLen}`);
  }
}

solve();
printAll();
