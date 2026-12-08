const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  let total = 0;
  for (let i = 0; i < n; i++) {
    a[i] = +data[ptr++];
    total += a[i];
  }
  const suffMin = new Int32Array(n + 1);
  suffMin[n] = 1000000000;
  for (let i = n - 1; i >= 0; i--) {
    suffMin[i] = a[i] < suffMin[i + 1] ? a[i] : suffMin[i + 1];
  }
  let stays = 0;
  for (let i = 0; i < n; i++) {
    stays += a[i] < suffMin[i + 1] ? a[i] : suffMin[i + 1];
  }
  const baseMoves = total - stays;
  const lLt = new Int32Array(n);
  const stk = [];
  for (let i = 0; i < n; i++) {
    while (stk.length > 0 && a[stk[stk.length - 1]] >= a[i]) stk.pop();
    lLt[i] = stk.length > 0 ? stk[stk.length - 1] : -1;
    stk.push(i);
  }
  let bestGain = 0;
  for (let k = 0; k < n; k++) {
    if (a[k] < suffMin[k + 1]) {
      const gain = (k - 1) - lLt[k];
      if (gain > bestGain) bestGain = gain;
    }
  }
  out.push(baseMoves + bestGain);
}
console.log(out.join('\n'));
