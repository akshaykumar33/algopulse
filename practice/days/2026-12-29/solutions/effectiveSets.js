const fs = require('fs');
const buf = fs.readFileSync(0);
let idx = 0;
const len = buf.length;

function readInt() {
  while (idx < len && buf[idx] <= 32) idx++;
  let val = 0;
  while (idx < len && buf[idx] > 32) {
    val = val * 10 + (buf[idx] - 48);
    idx++;
  }
  return val;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const xs = new Int32Array(n);
    const ys = new Int32Array(n);
    const order = new Int32Array(n);
    const dupMap = new Map();
    for (let i = 0; i < n; i++) {
      const x = readInt();
      const y = readInt();
      xs[i] = x;
      ys[i] = y;
      order[i] = i;
      const key = x * 10001 + y;
      dupMap.set(key, (dupMap.get(key) || 0) + 1);
    }

    order.sort((a, b) => xs[a] - xs[b] || ys[a] - ys[b]);
    const sx = new Int32Array(n);
    const sy = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      sx[i] = xs[order[i]];
      sy[i] = ys[order[i]];
    }

    const rad = new Float64Array(n);
    const eff = new Int32Array(n);

    for (let i = 0; i < n; i++) {
      const orig = order[i];
      const x = sx[i];
      const y = sy[i];
      const cnt = dupMap.get(x * 10001 + y);
      if (cnt > 1) {
        rad[orig] = 0;
        eff[orig] = cnt - 1;
        continue;
      }

      let best = 2000000000;
      for (let j = i - 1; j >= 0; j--) {
        const dx = x - sx[j];
        if (dx * dx >= best) break;
        const dy = y - sy[j];
        const d = dx * dx + dy * dy;
        if (d < best) best = d;
      }
      for (let j = i + 1; j < n; j++) {
        const dx = sx[j] - x;
        if (dx * dx >= best) break;
        const dy = y - sy[j];
        const d = dx * dx + dy * dy;
        if (d < best) best = d;
      }

      rad[orig] = Math.sqrt(best);
      const limit = 4 * best;
      let count = 0;
      for (let j = i - 1; j >= 0; j--) {
        const dx = x - sx[j];
        if (dx * dx > limit) break;
        const dy = y - sy[j];
        if (dx * dx + dy * dy <= limit) count++;
      }
      for (let j = i + 1; j < n; j++) {
        const dx = sx[j] - x;
        if (dx * dx > limit) break;
        const dy = y - sy[j];
        if (dx * dx + dy * dy <= limit) count++;
      }
      eff[orig] = count;
    }

    for (let i = 0; i < n; i++) {
      print(rad[i].toFixed(2) + ' ' + eff[i]);
    }
    print('');
  }
}

solve();
printAll();
