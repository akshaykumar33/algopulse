'use strict';
const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let p = 0;
const len = data.length;
const readInt = () => {
  while (p < len && data.charCodeAt(p) <= 32) p++;
  let neg = false;
  if (data.charCodeAt(p) === 45) { neg = true; p++; }
  let res = 0;
  while (p < len && data.charCodeAt(p) > 32) {
    res = res * 10 + (data.charCodeAt(p++) - 48);
  }
  return neg ? -res : res;
};
const out = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const x = new Float64Array(n);
    const y = new Float64Array(n);
    for (let i = 0; i < n; i++) x[i] = readInt();
    for (let i = 0; i < n; i++) y[i] = readInt();
    let dp = 0;
    for (let i = n - 1; i >= 0; i--) {
      const buy = (x[i] - y[i]) + dp;
      const skip = -dp;
      dp = buy > skip ? buy : skip;
    }
    if (dp > 0) out.push('Sunny');
    else if (dp < 0) out.push('Aubrey');
    else out.push('Draw');
  }
}
solve();
console.log(out.join('\n'));
