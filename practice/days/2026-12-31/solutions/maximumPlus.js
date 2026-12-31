const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(data[ptr++], 10);

const output = [];

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const N = readInt();
    const M = readInt();
    const sz = N * M;
    const g = new Float64Array(sz);
    for (let i = 0; i < sz; i++) {
      g[i] = readInt();
    }

    const up = new Float64Array(sz);
    const down = new Float64Array(sz);
    const left = new Float64Array(sz);
    const right = new Float64Array(sz);

    for (let i = 1; i < N; i++) {
      const row = i * M;
      const prow = row - M;
      for (let j = 0; j < M; j++) {
        const prev = up[prow + j];
        up[row + j] = g[prow + j] + (prev > 0 ? prev : 0);
      }
    }

    for (let i = N - 2; i >= 0; i--) {
      const row = i * M;
      const nrow = row + M;
      for (let j = 0; j < M; j++) {
        const prev = down[nrow + j];
        down[row + j] = g[nrow + j] + (prev > 0 ? prev : 0);
      }
    }

    for (let i = 0; i < N; i++) {
      const row = i * M;
      for (let j = 1; j < M; j++) {
        const prev = left[row + j - 1];
        left[row + j] = g[row + j - 1] + (prev > 0 ? prev : 0);
      }
      for (let j = M - 2; j >= 0; j--) {
        const prev = right[row + j + 1];
        right[row + j] = g[row + j + 1] + (prev > 0 ? prev : 0);
      }
    }

    let ans = -Infinity;
    for (let i = 1; i < N - 1; i++) {
      const row = i * M;
      for (let j = 1; j < M - 1; j++) {
        const idx = row + j;
        const val = g[idx] + up[idx] + down[idx] + left[idx] + right[idx];
        if (val > ans) ans = val;
      }
    }
    output.push(ans);
  }
  console.log(output.join('\n'));
}

solve();
