const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readStr = () => data[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function detBigInt(mat) {
  const n = mat.length;
  if (n === 0) return 1n;
  let sign = 1n;
  let prevPivot = 1n;
  for (let k = 0; k < n; k++) {
    let pivotRow = k;
    while (pivotRow < n && mat[pivotRow][k] === 0n) pivotRow++;
    if (pivotRow === n) return 0n;
    if (pivotRow !== k) {
      const tmp = mat[k];
      mat[k] = mat[pivotRow];
      mat[pivotRow] = tmp;
      sign = -sign;
    }
    const pivot = mat[k][k];
    for (let i = k + 1; i < n; i++) {
      for (let j = k + 1; j < n; j++) {
        mat[i][j] = (pivot * mat[i][j] - mat[i][k] * mat[k][j]) / prevPivot;
      }
      mat[i][k] = 0n;
    }
    prevPivot = pivot;
  }
  const ans = sign * mat[n - 1][n - 1];
  return ans < 0n ? -ans : ans;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const g = new Array(n);
    for (let i = 0; i < n; i++) g[i] = readStr();
    const p = readInt();

    const parent = new Int32Array(n);
    for (let i = 0; i < n; i++) parent[i] = i;
    function find(x) {
      while (parent[x] !== x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
      }
      return x;
    }

    let ok = true;
    for (let i = 0; i < p; i++) {
      const u = readInt() - 1;
      const v = readInt() - 1;
      if (g[u][v] !== '1') {
        ok = false;
      }
      const ru = find(u);
      const rv = find(v);
      if (ru === rv) {
        ok = false;
      } else {
        parent[ru] = rv;
      }
    }

    if (!ok) {
      print('0');
      continue;
    }

    const compId = new Int32Array(n).fill(-1);
    let m = 0;
    for (let i = 0; i < n; i++) {
      const r = find(i);
      if (compId[r] === -1) compId[r] = m++;
    }

    if (m === 1) {
      print('1');
      continue;
    }

    const sz = m - 1;
    const mat = Array.from({ length: sz }, () => new Array(sz).fill(0n));
    for (let i = 0; i < n; i++) {
      const ci = compId[find(i)];
      for (let j = i + 1; j < n; j++) {
        if (g[i][j] === '1') {
          const cj = compId[find(j)];
          if (ci !== cj) {
            if (ci < sz) mat[ci][ci] += 1n;
            if (cj < sz) mat[cj][cj] += 1n;
            if (ci < sz && cj < sz) {
              mat[ci][cj] -= 1n;
              mat[cj][ci] -= 1n;
            }
          }
        }
      }
    }

    print(detBigInt(mat).toString());
  }
}

solve();
printAll();
