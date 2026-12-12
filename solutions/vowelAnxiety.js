'use strict';

const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
const len = input.length;
let pos = 0;

function readInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  if (pos >= len) return 0;
  let res = 0;
  while (pos < len) {
    const c = input.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

function readToken() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  if (pos >= len) return '';
  const start = pos;
  while (pos < len && input.charCodeAt(pos) > 32) pos++;
  return input.slice(start, pos);
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const t = readInt();
  let buf = new Uint8Array(2097152);
  let outBuf = new Uint8Array(1048576);
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const s = readToken();
    if (2 * n > buf.length) buf = new Uint8Array(2 * n);
    if (n > outBuf.length) outBuf = new Uint8Array(n);
    let left = n;
    let right = n;
    let rev = false;
    for (let i = 0; i < n; i++) {
      const c = s.charCodeAt(i);
      if (c === 97 || c === 101 || c === 105 || c === 111 || c === 117) {
        rev = !rev;
      }
      if (rev) {
        buf[--left] = c;
      } else {
        buf[right++] = c;
      }
    }
    if (!rev) {
      print(Buffer.from(buf.buffer, buf.byteOffset + left, n).toString('ascii'));
    } else {
      for (let i = 0; i < n; i++) {
        outBuf[i] = buf[right - 1 - i];
      }
      print(Buffer.from(outBuf.buffer, outBuf.byteOffset, n).toString('ascii'));
    }
  }
}

solve();
printAll();
