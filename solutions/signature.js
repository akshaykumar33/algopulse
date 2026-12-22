const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function popcount(x) {
  x = x - ((x >>> 1) & 0x55555555);
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(data[ptr++], 10);
    const m = parseInt(data[ptr++], 10);
    const mask = (1 << m) - 1;
    const A = new Int32Array(n);
    const B = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const s = data[ptr++];
      let row = 0;
      for (let j = 0; j < m; j++) {
        if (s.charCodeAt(j) === 49) row |= 1 << j;
      }
      A[i] = row;
    }
    for (let i = 0; i < n; i++) {
      const s = data[ptr++];
      let row = 0;
      for (let j = 0; j < m; j++) {
        if (s.charCodeAt(j) === 49) row |= 1 << j;
      }
      B[i] = row;
    }
    let best = n * m;
    for (let dr = -n; dr <= n; dr++) {
      for (let dc = -m; dc <= m; dc++) {
        let diff = 0;
        for (let i = 0; i < n; i++) {
          const r = i + dr;
          let bRow = 0;
          if (r >= 0 && r < n) {
            bRow = dc >= 0 ? (B[r] >>> dc) : ((B[r] << (-dc)) & mask);
          }
          diff += popcount(A[i] ^ bRow);
          if (diff >= best) break;
        }
        if (diff < best) best = diff;
      }
    }
    out.push(best);
  }
  console.log(out.join('\n'));
}

solve();
