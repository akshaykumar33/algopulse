const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const q = parseInt(tokens[ptr++], 10);

    let size = 1;
    while (size < n) size <<= 1;
    const seg = new Int32Array(2 * size);
    const a = new Int32Array(n);

    let sum = 0;
    for (let i = 0; i < n; i++) {
      const v = parseInt(tokens[ptr++], 10);
      a[i] = v;
      sum += v;
      if (v === 1) seg[size + i] = 1;
    }
    for (let i = size - 1; i >= 1; i--) {
      seg[i] = seg[i << 1] + seg[(i << 1) | 1];
    }

    const firstOne = () => {
      if (seg[1] === 0) return -1;
      let u = 1;
      while (u < size) {
        u = seg[u << 1] > 0 ? u << 1 : (u << 1) | 1;
      }
      return u - size;
    };

    const lastOne = () => {
      if (seg[1] === 0) return -1;
      let u = 1;
      while (u < size) {
        u = seg[(u << 1) | 1] > 0 ? (u << 1) | 1 : u << 1;
      }
      return u - size;
    };

    for (let qi = 0; qi < q; qi++) {
      const op = parseInt(tokens[ptr++], 10);
      if (op === 1) {
        const s = parseInt(tokens[ptr++], 10);
        if (s > sum) {
          out.push('NO');
        } else if ((s & 1) === (sum & 1)) {
          out.push('YES');
        } else if (seg[1] === 0) {
          out.push('NO');
        } else {
          const f1 = firstOne();
          const l1 = lastOne();
          const opp1 = sum - (2 * f1 + 1);
          const opp2 = sum - (2 * (n - 1 - l1) + 1);
          const maxOpp = opp1 > opp2 ? opp1 : opp2;
          out.push(s <= maxOpp ? 'YES' : 'NO');
        }
      } else {
        const idx = parseInt(tokens[ptr++], 10) - 1;
        const v = parseInt(tokens[ptr++], 10);
        if (a[idx] !== v) {
          sum += v - a[idx];
          a[idx] = v;
          let p = size + idx;
          seg[p] = v === 1 ? 1 : 0;
          for (p >>= 1; p >= 1; p >>= 1) {
            seg[p] = seg[p << 1] + seg[(p << 1) | 1];
          }
        }
      }
    }
  }

  console.log(out.join('\n'));
}

solve();
