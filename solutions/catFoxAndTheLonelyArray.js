const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const last = new Int32Array(20).fill(-1);
  const maxGap = new Int32Array(20);
  for (let i = 0; i < n; i++) {
    const v = +data[ptr++];
    for (let b = 0; b < 20; b++) {
      if ((v >> b) & 1) {
        const g = i - last[b];
        if (g > maxGap[b]) maxGap[b] = g;
        last[b] = i;
      }
    }
  }
  let ans = 1;
  for (let b = 0; b < 20; b++) {
    if (last[b] !== -1) {
      const tail = n - last[b];
      if (tail > maxGap[b]) maxGap[b] = tail;
      if (maxGap[b] > ans) ans = maxGap[b];
    }
  }
  out.push(ans);
}
console.log(out.join('\n'));
