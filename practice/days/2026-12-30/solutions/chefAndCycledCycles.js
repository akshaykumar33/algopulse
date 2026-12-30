const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const q = nextInt();
    const aLen = new Int32Array(n);
    const off = new Int32Array(n + 1);
    const totC = new Int32Array(n);
    const pref = [];
    let cur = 0;
    for (let i = 0; i < n; i++) {
      const len = nextInt();
      aLen[i] = len;
      off[i] = cur;
      pref.push(0);
      let s = 0;
      for (let j = 0; j < len; j++) {
        s += nextInt();
        pref.push(s);
      }
      totC[i] = s;
      cur += len + 1;
    }
    off[n] = cur;
    const prefArr = Int32Array.from(pref);
    const outV = new Int32Array(n);
    const inV = new Int32Array(n);
    const bridgeW = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const v1 = nextInt() - 1;
      const v2 = nextInt() - 1;
      const w = nextInt();
      outV[i] = v1;
      inV[(i + 1) % n] = v2;
      bridgeW[i] = w;
    }
    const cdist = (c, u, v) => {
      const base = off[c];
      const d = Math.abs(prefArr[base + u] - prefArr[base + v]);
      const rem = totC[c] - d;
      return d < rem ? d : rem;
    };
    const sumB = new Int32Array(n + 1);
    const sumI = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      sumB[i + 1] = sumB[i] + bridgeW[i];
      sumI[i + 1] = sumI[i] + cdist(i, inV[i], outV[i]);
    }
    const totB = sumB[n];
    const totI = sumI[n];
    for (let i = 0; i < q; i++) {
      let v1 = nextInt() - 1;
      let c1 = nextInt() - 1;
      let v2 = nextInt() - 1;
      let c2 = nextInt() - 1;
      if (c1 > c2) {
        let tmp = c1;
        c1 = c2;
        c2 = tmp;
        tmp = v1;
        v1 = v2;
        v2 = tmp;
      }
      const p1 =
        cdist(c1, v1, outV[c1]) +
        (sumB[c2] - sumB[c1]) +
        (sumI[c2] - sumI[c1 + 1]) +
        cdist(c2, inV[c2], v2);
      const p2 =
        cdist(c1, v1, inV[c1]) +
        (totB - (sumB[c2] - sumB[c1])) +
        (totI - (sumI[c2 + 1] - sumI[c1])) +
        cdist(c2, outV[c2], v2);
      print(p1 < p2 ? p1 : p2);
    }
  }
}

solve();
printAll();
