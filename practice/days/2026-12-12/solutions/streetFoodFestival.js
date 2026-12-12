const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function readToken() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  if (ptr >= len) return '';
  const start = ptr;
  while (ptr < len && buf.charCodeAt(ptr) > 32) ptr++;
  return buf.slice(start, ptr);
}

function readInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let neg = false;
  if (ptr < len && buf.charCodeAt(ptr) === 45) {
    neg = true;
    ptr++;
  }
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return neg ? -res : res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function parseMilli(s) {
  const dot = s.indexOf('.');
  if (dot === -1) return BigInt(s) * 1000n;
  const intPart = s.slice(0, dot);
  const fracPart = s.slice(dot + 1).padEnd(3, '0').slice(0, 3);
  return BigInt(intPart || '0') * 1000n + BigInt(fracPart);
}

function solve() {
  const K = readInt();
  for (let tc = 0; tc < K; tc++) {
    const n = readInt();
    const t = parseMilli(readToken());
    let ans2 = 0n;
    let maxY = null;
    for (let i = 0; i < n; i++) {
      const x = parseMilli(readToken());
      const bi = BigInt(i);
      const y = x - bi * t;
      if (maxY === null || y > maxY) maxY = y;
      const c1 = 2n * (bi * t - x);
      const c2 = maxY - y;
      if (c1 > ans2) ans2 = c1;
      if (c2 > ans2) ans2 = c2;
    }
    const scaled = ans2 * 5n;
    const ip = scaled / 10000n;
    const fp = (scaled % 10000n).toString().padStart(4, '0');
    print(ip.toString() + '.' + fp);
  }
}

solve();
printAll();
