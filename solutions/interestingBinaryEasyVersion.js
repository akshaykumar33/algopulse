const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function readInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let neg = false;
  if (ptr < len && buf.charCodeAt(ptr) === 45) {
    neg = true;
    ptr++;
  }
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return neg ? -res : res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a0 = readInt();
    let dp0 = a0 === 0 ? 0 : 1e9;
    let dp1 = 1 - a0;
    let dp2 = 2 - a0;
    let dp3 = 3 - a0;
    for (let i = 1; i < n; i++) {
      const x = readInt();
      const n0 = x === 0 ? Math.min(dp1, dp2, dp3) : 1e9;
      const n1 = Math.min(dp0, dp2, dp3) + (1 - x);
      const n2 = Math.min(dp0, dp1, dp3) + (2 - x);
      const n3 = Math.min(dp0, dp1, dp2) + (3 - x);
      dp0 = n0;
      dp1 = n1;
      dp2 = n2;
      dp3 = n3;
    }
    print(Math.min(dp0, dp1, dp2, dp3));
  }
}

solve();
printAll();
