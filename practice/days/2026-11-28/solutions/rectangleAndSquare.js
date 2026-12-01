const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const d2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;

function rect(pts, sq) {
  const orders = [[0, 1, 2, 3], [0, 1, 3, 2], [0, 2, 1, 3]];
  for (const o of orders) {
    let ok = true;
    for (let i = 0; i < 4 && ok; i++) {
      const a = pts[o[(i + 3) % 4]], b = pts[o[i]], c = pts[o[(i + 1) % 4]];
      const ux = a[0] - b[0], uy = a[1] - b[1], vx = c[0] - b[0], vy = c[1] - b[1];
      if (ux * vx + uy * vy !== 0 || (ux === 0 && uy === 0) || (vx === 0 && vy === 0)) ok = false;
    }
    if (ok && sq && d2(pts[o[0]], pts[o[1]]) !== d2(pts[o[1]], pts[o[2]])) ok = false;
    if (ok) return true;
  }
  return false;
}

function solve() {
  const p = [];
  for (let i = 0; i < 8; i++) p.push(readIntArray());
  for (let mask = 0; mask < 256; mask++) {
    let c = 0;
    for (let x = mask; x; x >>= 1) c += x & 1;
    if (c !== 4) continue;
    const a = [], b = [];
    for (let i = 0; i < 8; i++) ((mask >> i) & 1 ? a : b).push(i);
    if (rect(a.map((i) => p[i]), true) && rect(b.map((i) => p[i]), false)) {
      print('YES');
      print(a.map((i) => i + 1).join(' '));
      print(b.map((i) => i + 1).join(' '));
      return;
    }
  }
  print('NO');
}

solve();
printAll();
