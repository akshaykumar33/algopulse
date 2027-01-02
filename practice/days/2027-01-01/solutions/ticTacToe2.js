const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

const INF = 1e9;
const out = [];

function minMaxSquare(grid, n, m, k, dqVal, dqIdx, rowMax) {
  const cols = m - k + 1;
  for (let r = 0; r < n; r++) {
    const base = r * m;
    const rbase = r * cols;
    let head = 0;
    let tail = 0;
    for (let c = 0; c < m; c++) {
      const v = grid[base + c];
      while (tail > head && dqVal[tail - 1] <= v) tail--;
      dqVal[tail] = v;
      dqIdx[tail] = c;
      tail++;
      if (dqIdx[head] <= c - k) head++;
      if (c >= k - 1) rowMax[rbase + c - k + 1] = dqVal[head];
    }
  }
  let best = INF;
  for (let c = 0; c < cols; c++) {
    let head = 0;
    let tail = 0;
    for (let r = 0; r < n; r++) {
      const v = rowMax[r * cols + c];
      while (tail > head && dqVal[tail - 1] <= v) tail--;
      dqVal[tail] = v;
      dqIdx[tail] = r;
      tail++;
      if (dqIdx[head] <= r - k) head++;
      if (r >= k - 1) {
        if (dqVal[head] < best) best = dqVal[head];
      }
    }
  }
  return best;
}

function solve() {
  const T = nextInt();
  const dqVal = new Int32Array(1005);
  const dqIdx = new Int32Array(1005);
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const m = nextInt();
    const k = nextInt();
    const nm = n * m;
    const tA = new Int32Array(nm);
    const tB = new Int32Array(nm);
    tA.fill(INF);
    tB.fill(INF);
    for (let move = 1; move <= nm; move++) {
      const x = nextInt() - 1;
      const y = nextInt() - 1;
      const p = x * m + y;
      if (move & 1) tA[p] = move;
      else tB[p] = move;
    }
    const rowMax = new Int32Array(n * (m - k + 1));
    const winA = minMaxSquare(tA, n, m, k, dqVal, dqIdx, rowMax);
    const winB = minMaxSquare(tB, n, m, k, dqVal, dqIdx, rowMax);
    if (winA >= INF && winB >= INF) out.push('Draw');
    else if (winA < winB) out.push('Alice');
    else out.push('Bob');
  }
}

solve();
console.log(out.join('\n'));
