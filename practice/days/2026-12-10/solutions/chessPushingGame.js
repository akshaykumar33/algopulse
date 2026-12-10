const fs = require('fs');

const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let sign = 1;
  if (data.charCodeAt(pos) === 45) {
    sign = -1;
    pos++;
  }
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res * sign;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const d = nextInt();
  const k = nextInt();
  if (k === 0) {
    print(1);
    return;
  }
  if (k % 3 !== 0 || d === 0) {
    print(0);
    return;
  }

  const w = d + 1;
  const nStates = w * w;
  const idx0 = new Int32Array(nStates).fill(-1);
  const states0 = [];
  for (let a = 0; a <= d; a++) {
    for (let b = 0; b <= d; b++) {
      if ((a + 2 * b) % 3 === 0) {
        idx0[a * w + b] = states0.length;
        states0.push([a, b]);
      }
    }
  }

  const m = states0.length;
  const MOD = 1000000007n;
  const mat = Array.from({ length: m }, () => new Array(m).fill(0n));

  for (let s = 0; s < m; s++) {
    const [a0, b0] = states0[s];
    const step1 = [];
    if (a0 + 1 <= d) step1.push([a0 + 1, b0]);
    if (a0 - 1 >= 0 && b0 + 1 <= d) step1.push([a0 - 1, b0 + 1]);
    if (b0 - 1 >= 0) step1.push([a0, b0 - 1]);

    for (const [a1, b1] of step1) {
      const step2 = [];
      if (a1 + 1 <= d) step2.push([a1 + 1, b1]);
      if (a1 - 1 >= 0 && b1 + 1 <= d) step2.push([a1 - 1, b1 + 1]);
      if (b1 - 1 >= 0) step2.push([a1, b1 - 1]);

      for (const [a2, b2] of step2) {
        if (a2 + 1 <= d) {
          const id = idx0[(a2 + 1) * w + b2];
          if (id !== -1) mat[id][s] += 1n;
        }
        if (a2 - 1 >= 0 && b2 + 1 <= d) {
          const id = idx0[(a2 - 1) * w + (b2 + 1)];
          if (id !== -1) mat[id][s] += 1n;
        }
        if (b2 - 1 >= 0) {
          const id = idx0[a2 * w + (b2 - 1)];
          if (id !== -1) mat[id][s] += 1n;
        }
      }
    }
  }

  let vec = new Array(m).fill(0n);
  vec[0] = 1n;
  let cur = mat;
  let exp = Math.floor(k / 3);

  while (exp > 0) {
    if (exp & 1) {
      const nvec = new Array(m).fill(0n);
      for (let i = 0; i < m; i++) {
        let sum = 0n;
        const row = cur[i];
        for (let j = 0; j < m; j++) {
          sum += row[j] * vec[j];
        }
        nvec[i] = sum % MOD;
      }
      vec = nvec;
    }
    exp >>= 1;
    if (exp > 0) {
      const nmat = Array.from({ length: m }, () => new Array(m).fill(0n));
      for (let i = 0; i < m; i++) {
        const ri = cur[i];
        const nri = nmat[i];
        for (let t = 0; t < m; t++) {
          const vit = ri[t];
          if (vit === 0n) continue;
          const rt = cur[t];
          for (let j = 0; j < m; j++) {
            nri[j] += vit * rt[j];
          }
        }
        for (let j = 0; j < m; j++) nri[j] %= MOD;
      }
      cur = nmat;
    }
  }

  print(vec[0].toString());
}

solve();
printAll();
