const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const k = +data[ptr++];
const m = n - k + 1;
const rowMin = new Int32Array(n * m);
const dq = new Int32Array(n);
const row = new Int32Array(n);
for (let r = 0; r < n; r++) {
  for (let c = 0; c < n; c++) row[c] = +data[ptr++];
  let head = 0, tail = 0;
  const base = r * m;
  for (let c = 0; c < n; c++) {
    while (head < tail && dq[head] <= c - k) head++;
    const v = row[c];
    while (head < tail && row[dq[tail - 1]] >= v) tail--;
    dq[tail++] = c;
    if (c >= k - 1) rowMin[base + c - k + 1] = row[dq[head]];
  }
}
const outGrid = new Int32Array(m * m);
for (let c = 0; c < m; c++) {
  let head = 0, tail = 0;
  for (let r = 0; r < n; r++) {
    while (head < tail && dq[head] <= r - k) head++;
    const v = rowMin[r * m + c];
    while (head < tail && rowMin[dq[tail - 1] * m + c] >= v) tail--;
    dq[tail++] = r;
    if (r >= k - 1) outGrid[(r - k + 1) * m + c] = rowMin[dq[head] * m + c];
  }
}
const out = new Array(m);
for (let r = 0; r < m; r++) {
  const line = new Array(m);
  const base = r * m;
  for (let c = 0; c < m; c++) line[c] = outGrid[base + c];
  out[r] = line.join(' ');
}
console.log(out.join('\n'));
