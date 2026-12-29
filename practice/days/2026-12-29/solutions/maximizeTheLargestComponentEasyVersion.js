const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [n, m] = readIntArray();
    const total = n * m;
    const grid = new Uint8Array(total);
    for (let r = 0; r < n; r++) {
      const s = readLine().trim();
      const base = r * m;
      for (let c = 0; c < m; c++) {
        grid[base + c] = s.charCodeAt(c) === 35 ? 1 : 0;
      }
    }
    const comp = new Int32Array(total).fill(-1);
    const compSize = [];
    const q = new Int32Array(total);
    for (let i = 0; i < total; i++) {
      if (grid[i] === 0 || comp[i] !== -1) continue;
      const id = compSize.length;
      let head = 0;
      let tail = 0;
      q[tail++] = i;
      comp[i] = id;
      while (head < tail) {
        const cur = q[head++];
        const r = Math.floor(cur / m);
        const c = cur - r * m;
        if (r > 0) {
          const ni = cur - m;
          if (grid[ni] === 1 && comp[ni] === -1) {
            comp[ni] = id;
            q[tail++] = ni;
          }
        }
        if (r + 1 < n) {
          const ni = cur + m;
          if (grid[ni] === 1 && comp[ni] === -1) {
            comp[ni] = id;
            q[tail++] = ni;
          }
        }
        if (c > 0) {
          const ni = cur - 1;
          if (grid[ni] === 1 && comp[ni] === -1) {
            comp[ni] = id;
            q[tail++] = ni;
          }
        }
        if (c + 1 < m) {
          const ni = cur + 1;
          if (grid[ni] === 1 && comp[ni] === -1) {
            comp[ni] = id;
            q[tail++] = ni;
          }
        }
      }
      compSize.push(tail);
    }
    const seen = new Int32Array(compSize.length);
    let stamp = 0;
    let ans = 0;
    for (let r = 0; r < n; r++) {
      stamp++;
      let cur = 0;
      const base = r * m;
      for (let c = 0; c < m; c++) {
        const idx = base + c;
        if (grid[idx] === 0) cur++;
        else {
          const id = comp[idx];
          if (seen[id] !== stamp) {
            seen[id] = stamp;
            cur += compSize[id];
          }
        }
        if (r > 0) {
          const id = comp[idx - m];
          if (id !== -1 && seen[id] !== stamp) {
            seen[id] = stamp;
            cur += compSize[id];
          }
        }
        if (r + 1 < n) {
          const id = comp[idx + m];
          if (id !== -1 && seen[id] !== stamp) {
            seen[id] = stamp;
            cur += compSize[id];
          }
        }
      }
      if (cur > ans) ans = cur;
    }
    for (let c = 0; c < m; c++) {
      stamp++;
      let cur = 0;
      for (let r = 0; r < n; r++) {
        const idx = r * m + c;
        if (grid[idx] === 0) cur++;
        else {
          const id = comp[idx];
          if (seen[id] !== stamp) {
            seen[id] = stamp;
            cur += compSize[id];
          }
        }
        if (c > 0) {
          const id = comp[idx - 1];
          if (id !== -1 && seen[id] !== stamp) {
            seen[id] = stamp;
            cur += compSize[id];
          }
        }
        if (c + 1 < m) {
          const id = comp[idx + 1];
          if (id !== -1 && seen[id] !== stamp) {
            seen[id] = stamp;
            cur += compSize[id];
          }
        }
      }
      if (cur > ans) ans = cur;
    }
    print(ans);
  }
}

solve();
printAll();
