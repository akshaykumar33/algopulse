const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(input[ptr++], 10);
    const dpMin = Array.from({ length: n }, () => new Array(n).fill(0));
    const dpMax = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let i = 0; i < n; i++) {
      const v = parseInt(input[ptr++], 10);
      dpMin[i][i] = v;
      dpMax[i][i] = v;
    }
    for (let len = 2; len <= n; len++) {
      for (let l = 0; l + len - 1 < n; l++) {
        const r = l + len - 1;
        let mn = Infinity;
        let mx = -Infinity;
        for (let k = l; k < r; k++) {
          const cMin = dpMin[l][k] + 2 * dpMin[k + 1][r];
          const cMax = dpMax[l][k] + 2 * dpMax[k + 1][r];
          if (cMin < mn) mn = cMin;
          if (cMax > mx) mx = cMax;
        }
        dpMin[l][r] = mn;
        dpMax[l][r] = mx;
      }
    }
    out.push(dpMin[0][n - 1] + ' ' + dpMax[0][n - 1]);
  }
  console.log(out.join('\n'));
}

solve();
