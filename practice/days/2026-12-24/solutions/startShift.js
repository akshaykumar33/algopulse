const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const len = 2 * n;
    const first = new Int32Array(n + 1).fill(-1);
    const seq = new Int32Array(n);
    let idx = 0;
    for (let i = 0; i < len; i++) {
      const x = nextInt();
      if (first[x] === -1) {
        first[x] = i;
      } else {
        seq[idx++] = first[x];
      }
    }
    let dec = 1;
    while (dec < n && seq[dec - 1] > seq[dec]) {
      dec++;
    }
    let inc = n - 1;
    while (inc > 0 && seq[inc - 1] < seq[inc]) {
      inc--;
    }
    out.push(dec >= inc ? 'Yes' : 'No');
  }
}

solve();
console.log(out.join('\n'));
