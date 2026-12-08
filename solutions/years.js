const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const b = new Int32Array(n);
const d = new Int32Array(n);
for (let i = 0; i < n; i++) {
  b[i] = +data[ptr++];
  d[i] = +data[ptr++];
}
b.sort();
d.sort();
let i = 0, j = 0;
let cur = 0, bestY = 0, bestK = 0;
while (i < n) {
  if (d[j] <= b[i]) {
    cur--;
    j++;
  } else {
    cur++;
    if (cur > bestK) {
      bestK = cur;
      bestY = b[i];
    }
    i++;
  }
}
console.log(bestY + ' ' + bestK);
