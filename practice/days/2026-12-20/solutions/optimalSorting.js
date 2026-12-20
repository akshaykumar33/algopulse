const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const out = [];
const T = Number(input[ptr++]);

for (let t = 0; t < T; t++) {
  const n = Number(input[ptr++]);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(input[ptr++]);

  const suffMin = new Int32Array(n);
  suffMin[n - 1] = a[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    suffMin[i] = a[i] < suffMin[i + 1] ? a[i] : suffMin[i + 1];
  }

  let ans = 0;
  let segMin = a[0];
  let segMax = a[0];
  for (let i = 0; i < n; i++) {
    const v = a[i];
    if (v < segMin) segMin = v;
    if (v > segMax) segMax = v;
    if (i === n - 1 || segMax <= suffMin[i + 1]) {
      ans += segMax - segMin;
      if (i + 1 < n) {
        segMin = a[i + 1];
        segMax = a[i + 1];
      }
    }
  }
  out.push(ans);
}

console.log(out.join('\n'));
