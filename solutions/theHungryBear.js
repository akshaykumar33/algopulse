const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

function solve() {
  const N = nextInt();
  const M = nextInt();
  const K = nextInt();
  const rowPref = Array.from({ length: N + 1 }, () => new Int32Array(M));
  for (let i = 1; i <= N; i++) {
    const s = tokens[ptr++];
    const prev = rowPref[i - 1];
    const cur = rowPref[i];
    for (let j = 0; j < M; j++) {
      cur[j] = prev[j] + (s.charCodeAt(j) === 72 ? 1 : 0);
    }
  }
  const stride = M + 2;
  const diff = new Float64Array((N + 1) * stride);
  const col = new Int32Array(M);
  for (let r1 = 0; r1 < N; r1++) {
    const p1 = rowPref[r1];
    for (let r2 = r1 + 1; r2 <= N; r2++) {
      const p2 = rowPref[r2];
      const h = r2 - r1;
      const base = h * stride;
      for (let j = 0; j < M; j++) col[j] = p2[j] - p1[j];
      let c1 = 0;
      let sum = 0;
      for (let c2 = 0; c2 < M; c2++) {
        sum += col[c2];
        if (sum >= K) {
          while (c1 < c2 && sum - col[c1] >= K) {
            sum -= col[c1];
            c1++;
          }
          diff[base + (c2 - c1 + 1)] += 1;
          diff[base + (c2 + 2)] -= 1;
        }
      }
    }
  }
  for (let h = 1; h <= N; h++) {
    const base = h * stride;
    const prevBase = (h - 1) * stride;
    let run = 0;
    for (let w = 1; w <= M; w++) {
      run += diff[base + w];
      diff[base + w] = run + diff[prevBase + w] + diff[base + w - 1] - diff[prevBase + w - 1];
    }
  }
  const Q = nextInt();
  const out = new Array(Q);
  for (let q = 0; q < Q; q++) {
    const a = nextInt();
    const b = nextInt();
    out[q] = diff[a * stride + b];
  }
  console.log(out.join('\n'));
}

solve();
