const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const n = readInt();
  const m = readInt();
  const k = readInt();
  const grid = new Array(n);
  for (let i = 0; i < n; i++) {
    grid[i] = input[ptr++];
  }
  const comp = new Int32Array(n * m);
  comp.fill(-1);
  const ans = [];
  const q = new Int32Array(n * m);
  const dr = [-1, 1, 0, 0];
  const dc = [0, 0, -1, 1];
  let cid = 0;
  const out = new Array(k);
  for (let qi = 0; qi < k; qi++) {
    const x = readInt() - 1;
    const y = readInt() - 1;
    const startIdx = x * m + y;
    if (comp[startIdx] === -1) {
      let head = 0;
      let tail = 0;
      q[tail++] = startIdx;
      comp[startIdx] = cid;
      let pics = 0;
      while (head < tail) {
        const cur = q[head++];
        const r = (cur / m) | 0;
        const c = cur - r * m;
        for (let d = 0; d < 4; d++) {
          const nr = r + dr[d];
          const nc = c + dc[d];
          if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
          if (grid[nr].charCodeAt(nc) === 42) {
            pics++;
          } else {
            const nidx = nr * m + nc;
            if (comp[nidx] === -1) {
              comp[nidx] = cid;
              q[tail++] = nidx;
            }
          }
        }
      }
      ans.push(pics);
      cid++;
    }
    out[qi] = ans[comp[startIdx]];
  }
  console.log(out.join('\n'));
}

solve();
