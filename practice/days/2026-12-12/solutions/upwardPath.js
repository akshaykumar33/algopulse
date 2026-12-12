const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  const INF = 1e9;
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const a1 = new Int32Array(n);
    const a2 = new Int32Array(n);
    for (let i = 0; i < n; i++) a1[i] = nextInt();
    for (let i = 0; i < n; i++) a2[i] = nextInt();
    const lo = new Int32Array(n);
    const hi = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      if (a1[i] <= a2[i]) {
        lo[i] = a1[i];
        hi[i] = a2[i];
      } else {
        lo[i] = a2[i];
        hi[i] = a1[i];
      }
    }
    const prefMin = new Int32Array(n);
    prefMin[0] = lo[0];
    for (let i = 1; i < n; i++) {
      const prev = prefMin[i - 1];
      if (prev <= lo[i]) prefMin[i] = lo[i];
      else if (prev <= hi[i]) prefMin[i] = hi[i];
      else prefMin[i] = INF;
    }
    const suffMax = new Int32Array(n);
    suffMax[n - 1] = hi[n - 1];
    for (let i = n - 2; i >= 0; i--) {
      const nxt = suffMax[i + 1];
      if (hi[i] <= nxt) suffMax[i] = hi[i];
      else if (lo[i] <= nxt) suffMax[i] = lo[i];
      else suffMax[i] = -1;
    }
    let ok = false;
    for (let k = 0; k < n; k++) {
      const leftOk = k === 0 || prefMin[k - 1] <= lo[k];
      const rightOk = k === n - 1 || hi[k] <= suffMax[k + 1];
      if (leftOk && rightOk) {
        ok = true;
        break;
      }
    }
    print(ok ? 'Yes' : 'No');
  }
}

solve();
printAll();
