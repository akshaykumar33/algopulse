const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number);
let idx = 0;
const MOD = 1000000007;

function mul(x, y, m) {
  const yh = [], yl = [];
  for (let k = 0; k < m; k++) {
    yh.push(y[k].map(v => Math.floor(v / 32768)));
    yl.push(y[k].map(v => v & 32767));
  }
  const z = [];
  for (let i = 0; i < x.length; i++) {
    const row = new Array(m);
    for (let j = 0; j < m; j++) {
      let sh = 0, sl = 0;
      for (let k = 0; k < m; k++) {
        const v = x[i][k];
        sh += v * yh[k][j];
        sl += v * yl[k][j];
      }
      row[j] = ((sh % MOD) * 32768 + sl) % MOD;
    }
    z.push(row);
  }
  return z;
}

const cache = new Map();

function solve() {
  const t = input[idx++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = input[idx++], m = input[idx++];
    if (!cache.has(m)) {
      const A = [], B = [];
      for (let i = 0; i < m; i++) {
        A.push(new Array(m).fill(0));
        B.push(new Array(m).fill(0));
        for (let j = Math.max(0, i - 1); j <= Math.min(m - 1, i + 1); j++) {
          B[i][j] = 1;
          if (j !== i) A[i][j] = 1;
        }
      }
      const pw = [mul(A, B, m)];
      for (let i = 1; i < 30; i++) pw.push(mul(pw[i - 1], pw[i - 1], m));
      cache.set(m, [A, pw]);
    }
    const [A, pw] = cache.get(m);
    let v = [new Array(m).fill(1)];
    const h = Math.floor((n - 1) / 2);
    for (let b = 0; b < 30; b++) if ((h >> b) & 1) v = mul(v, pw[b], m);
    if ((n - 1) % 2 === 1) v = mul(v, A, m);
    let ans = 0;
    for (const x of v[0]) ans = (ans + x) % MOD;
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
