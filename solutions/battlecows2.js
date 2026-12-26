const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const q = nextInt();
    const size = 1 << n;
    const seg = new Uint32Array(size * 2);
    for (let i = 0; i < size; i++) {
      seg[size + i] = nextInt() >>> 0;
    }
    for (let i = size - 1; i >= 1; i--) {
      seg[i] = (seg[i << 1] ^ seg[(i << 1) | 1]) >>> 0;
    }
    for (let i = 0; i < q; i++) {
      const b = nextInt() - 1;
      const c = nextInt() >>> 0;
      let idx = size + b;
      let cur = c;
      let ans = 0;
      let block = 1;
      for (let lvl = 0; lvl < n; lvl++) {
        const isRight = idx & 1;
        const sib = seg[idx ^ 1];
        if (isRight) {
          if (sib >= cur) ans += block;
        } else {
          if (sib > cur) ans += block;
        }
        cur = (cur ^ sib) >>> 0;
        idx >>= 1;
        block <<= 1;
      }
      print(ans);
    }
  }
}

solve();
printAll();
