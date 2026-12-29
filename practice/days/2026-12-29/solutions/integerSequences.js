const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function swapBits(x, i, j) {
  if (i === j) return x;
  const bi = (x >> i) & 1;
  const bj = (x >> j) & 1;
  if (bi === bj) return x;
  return x ^ (1 << i) ^ (1 << j);
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const a = readInt();
    const b = readInt();
    const diff = a ^ b;
    const adj = (diff & (diff - 1)) === 0;

    if (adj && n <= 2) {
      print('-1');
      continue;
    }

    const total = 1 << n;
    const seq = new Int32Array(total);
    if (!adj) {
      for (let i = 0; i < total; i++) {
        seq[i] = i ^ (i >> 1);
      }
    } else {
      let k = 0;
      while (((diff >> k) & 1) === 0) k++;
      for (let i = 0; i < total; i++) {
        let g = i ^ (i >> 1);
        g = swapBits(g, 0, 1);
        g = swapBits(g, 0, k);
        seq[i] = g ^ a;
      }
    }
    print(seq.join(' '));
  }
}

solve();
printAll();
