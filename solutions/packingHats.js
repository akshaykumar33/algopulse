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
  const NEG_INF = -1e18;
  const POS_INF = 1e18;

  for (let t = 0; t < T; t++) {
    const n = readInt();
    const h = readIntArray();
    const r = readIntArray();

    const idx = new Int32Array(n);
    for (let i = 0; i < n; i++) idx[i] = i;
    idx.sort((a, b) => h[a] - h[b]);
    const rk = new Int32Array(n);
    for (let i = 0; i < n; i++) rk[idx[i]] = i + 1;

    const bit1 = new Float64Array(n + 1).fill(NEG_INF);
    const bit2 = new Float64Array(n + 1).fill(NEG_INF);
    const x = new Float64Array(n);

    const updMax = (bit, i, v) => {
      for (; i <= n; i += i & -i) {
        if (v > bit[i]) bit[i] = v;
      }
    };
    const qryMax = (bit, i) => {
      let res = NEG_INF;
      for (; i > 0; i -= i & -i) {
        if (bit[i] > res) res = bit[i];
      }
      return res;
    };

    let mxEnd = NEG_INF;
    for (let i = 0; i < n; i++) {
      const k = rk[i];
      const invK = n - k + 1;
      const b1 = qryMax(bit1, k - 1);
      const b2 = qryMax(bit2, invK - 1);
      let xi = 0;
      if (b1 > xi) xi = b1;
      if (b2 > NEG_INF && b2 + r[i] > xi) xi = b2 + r[i];
      x[i] = xi;
      const end = xi + r[i];
      if (end > mxEnd) mxEnd = end;
      updMax(bit1, k, end);
      updMax(bit2, invK, xi);
    }

    const bit3 = new Float64Array(n + 1).fill(POS_INF);
    const bit4 = new Float64Array(n + 1).fill(POS_INF);

    const updMin = (bit, i, v) => {
      for (; i <= n; i += i & -i) {
        if (v < bit[i]) bit[i] = v;
      }
    };
    const qryMin = (bit, i) => {
      let res = POS_INF;
      for (; i > 0; i -= i & -i) {
        if (bit[i] < res) res = bit[i];
      }
      return res;
    };

    let mnStart = POS_INF;
    for (let i = n - 1; i >= 0; i--) {
      const k = rk[i];
      const invK = n - k + 1;
      const l1 = qryMin(bit3, invK - 1);
      const l2 = qryMin(bit4, k - 1);
      let yi = mxEnd - r[i];
      if (l1 < POS_INF && l1 - r[i] < yi) yi = l1 - r[i];
      if (l2 < yi) yi = l2;
      const start = yi - r[i];
      if (start < mnStart) mnStart = start;
      updMin(bit3, invK, yi);
      updMin(bit4, k, start);
    }

    print(mxEnd - mnStart);
  }
}

solve();
printAll();
