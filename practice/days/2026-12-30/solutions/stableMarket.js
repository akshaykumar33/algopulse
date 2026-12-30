const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;
function nextInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let val = 0;
  while (ptr < len && buf[ptr] > 32) {
    val = val * 10 + (buf[ptr++] - 48);
  }
  return val;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const q = nextInt();
    const a = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) a[i] = nextInt();
    const runId = new Int32Array(n + 1);
    const runS = new Int32Array(n + 1);
    const runE = new Int32Array(n + 1);
    const runLen = new Int32Array(n + 1);
    let rc = 0;
    let i = 1;
    while (i <= n) {
      let j = i;
      while (j <= n && a[j] === a[i]) j++;
      rc++;
      runS[rc] = i;
      runE[rc] = j - 1;
      runLen[rc] = j - i;
      for (let k = i; k < j; k++) runId[k] = rc;
      i = j;
    }
    const rOrder = new Int32Array(rc);
    for (let k = 0; k < rc; k++) rOrder[k] = k + 1;
    rOrder.sort((x, y) => runLen[y] - runLen[x]);

    const qL = new Int32Array(q);
    const qR = new Int32Array(q);
    const qK = new Int32Array(q);
    const qAns = new Int32Array(q);
    const qOrder = new Int32Array(q);
    for (let k = 0; k < q; k++) {
      qL[k] = nextInt();
      qR[k] = nextInt();
      qK[k] = nextInt();
      qOrder[k] = k;
    }
    qOrder.sort((x, y) => qK[y] - qK[x]);

    const bit = new Int32Array(rc + 2);
    const bitAdd = (idx) => {
      for (; idx <= rc; idx += idx & -idx) bit[idx]++;
    };
    const bitSum = (idx) => {
      let s = 0;
      for (; idx > 0; idx -= idx & -idx) s += bit[idx];
      return s;
    };

    let rp = 0;
    for (let idx = 0; idx < q; idx++) {
      const qi = qOrder[idx];
      const l = qL[qi];
      const r = qR[qi];
      const k = qK[qi];
      while (rp < rc && runLen[rOrder[rp]] >= k) {
        bitAdd(rOrder[rp]);
        rp++;
      }
      const idL = runId[l];
      const idR = runId[r];
      if (idL === idR) {
        qAns[qi] = r - l + 1 >= k ? 1 : 0;
      } else {
        let cnt = 0;
        if (runE[idL] - l + 1 >= k) cnt++;
        if (r - runS[idR] + 1 >= k) cnt++;
        if (idL + 1 <= idR - 1) {
          cnt += bitSum(idR - 1) - bitSum(idL);
        }
        qAns[qi] = cnt;
      }
    }
    for (let k = 0; k < q; k++) print(qAns[k]);
  }
}

solve();
printAll();
