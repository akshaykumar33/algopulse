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
    const grid = new Int16Array(sz);
    const rem = new Int16Array(sz);
    rem.fill(-1);

    let maxT = 0;
    const buckets = [];

    for (let i = 0; i < sz; i++) {
      const v = readInt();
      grid[i] = v;
      if (v > 0) {
        rem[i] = v;
        if (v > maxT) maxT = v;
        if (buckets[v] === undefined) buckets[v] = [];
        buckets[v].push(i);
      }
    }

    for (let t = maxT; t >= 1; t--) {
      const q = buckets[t];
      if (!q) continue;
      for (let qi = 0; qi < q.length; qi++) {
        const u = q[qi];
        if (rem[u] > t) continue;
        const nt = t - 1;
        const r = Math.floor(u / M);
        const c = u - r * M;

        if (r > 0) {
          const v = u - M;
          if (grid[v] !== -1 && rem[v] < nt) {
            rem[v] = nt;
            if (buckets[nt] === undefined) buckets[nt] = [];
            buckets[nt].push(v);
          }
        }
        if (r + 1 < N) {
          const v = u + M;
          if (grid[v] !== -1 && rem[v] < nt) {
            rem[v] = nt;
            if (buckets[nt] === undefined) buckets[nt] = [];
            buckets[nt].push(v);
          }
        }
        if (c > 0) {
          const v = u - 1;
          if (grid[v] !== -1 && rem[v] < nt) {
            rem[v] = nt;
            if (buckets[nt] === undefined) buckets[nt] = [];
            buckets[nt].push(v);
          }
        }
        if (c + 1 < M) {
          const v = u + 1;
          if (grid[v] !== -1 && rem[v] < nt) {
            rem[v] = nt;
            if (buckets[nt] === undefined) buckets[nt] = [];
            buckets[nt].push(v);
          }
        }
      }
    }

    for (let i = 0; i < N; i++) {
      const base = i * M;
      let line = '';
      for (let j = 0; j < M; j++) {
        const id = base + j;
        if (grid[id] === -1) line += 'B';
        else if (rem[id] >= 0) line += 'Y';
        else line += 'N';
      }
      output.push(line);
    }
  }
  console.log(output.join('\n'));
}

solve();
