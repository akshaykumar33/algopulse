const fs = require('fs');
const buf = fs.readFileSync(0);
const lenBuf = buf.length;
let ptr = 0;
function nextInt() {
  while (ptr < lenBuf && buf[ptr] <= 32) ptr++;
  let res = 0;
  while (ptr < lenBuf && buf[ptr] > 32) {
    res = res * 10 + (buf[ptr] - 48);
    ptr++;
  }
  return res;
}
const t = nextInt();
const chunks = [];
for (let tc = 0; tc < t; tc++) {
  const n = nextInt();
  const m = nextInt();
  let s0 = 0;
  let s1 = 0;
  let v1 = 0, vn = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      const v = nextInt();
      if ((r + c) & 1) s1 += v;
      else s0 += v;
      if (n === 1 && c === 1) v1 = v;
      if (n === 1 && c === m - 2) vn = v;
      if (m === 1 && r === 1) v1 = v;
      if (m === 1 && r === n - 2) vn = v;
    }
  }
  if (n === 1) {
    if (v1 >= vn) chunks.push(v1 + '\n3\n0 0\n0 1\n0 0\n');
    else chunks.push(vn + '\n3\n0 ' + (m - 1) + '\n0 ' + (m - 2) + '\n0 ' + (m - 1) + '\n');
    continue;
  }
  if (m === 1) {
    if (v1 >= vn) chunks.push(v1 + '\n3\n0 0\n1 0\n0 0\n');
    else chunks.push(vn + '\n3\n' + (n - 1) + ' 0\n' + (n - 2) + ' 0\n' + (n - 1) + ' 0\n');
    continue;
  }
  let len = 0;
  let bestSum = s1;
  let wantR = 0;
  let wantC = 0;
  const isOdd = (n & 1) && (m & 1);
  if (!isOdd && s0 > s1) {
    bestSum = s0;
    if ((n & 1) === 0) wantR = n - 1;
    else wantC = m - 1;
  }
  const sz = isOdd ? n * m - 1 : n * m;
  const pr = new Int32Array(sz);
  const pc = new Int32Array(sz);
  if ((n & 1) === 0) {
    for (let c = 0; c < m; c++) { pr[len] = 0; pc[len++] = c; }
    for (let r = 1; r <= n - 2; r++) {
      if (r & 1) { for (let c = m - 1; c >= 1; c--) { pr[len] = r; pc[len++] = c; } }
      else { for (let c = 1; c < m; c++) { pr[len] = r; pc[len++] = c; } }
    }
    for (let c = m - 1; c >= 0; c--) { pr[len] = n - 1; pc[len++] = c; }
    for (let r = n - 2; r >= 1; r--) { pr[len] = r; pc[len++] = 0; }
  } else if ((m & 1) === 0) {
    for (let r = 0; r < n; r++) { pr[len] = r; pc[len++] = 0; }
    for (let c = 1; c <= m - 2; c++) {
      if (c & 1) { for (let r = n - 1; r >= 1; r--) { pr[len] = r; pc[len++] = c; } }
      else { for (let r = 1; r < n; r++) { pr[len] = r; pc[len++] = c; } }
    }
    for (let r = n - 1; r >= 0; r--) { pr[len] = r; pc[len++] = m - 1; }
    for (let c = m - 2; c >= 1; c--) { pr[len] = 0; pc[len++] = c; }
  } else if (n === 3) {
    for (let c = 0; c < m; c++) { pr[len] = 0; pc[len++] = c; }
    pr[len] = 1; pc[len++] = m - 1;
    for (let c = m - 2; c >= 1; c -= 2) {
      pr[len] = 1; pc[len++] = c;
      pr[len] = 2; pc[len++] = c;
      pr[len] = 2; pc[len++] = c - 1;
      pr[len] = 1; pc[len++] = c - 1;
    }
  } else {
    for (let c = 0; c < m; c++) { pr[len] = 0; pc[len++] = c; }
    for (let r = 1; r <= n - 4; r++) {
      if (r & 1) { for (let c = m - 1; c >= 1; c--) { pr[len] = r; pc[len++] = c; } }
      else { for (let c = 1; c < m; c++) { pr[len] = r; pc[len++] = c; } }
    }
    for (let c = 1; c < m; c++) { pr[len] = n - 3; pc[len++] = c; }
    pr[len] = n - 2; pc[len++] = m - 1;
    for (let c = m - 2; c >= 1; c -= 2) {
      pr[len] = n - 2; pc[len++] = c;
      pr[len] = n - 1; pc[len++] = c;
      pr[len] = n - 1; pc[len++] = c - 1;
      pr[len] = n - 2; pc[len++] = c - 1;
    }
    for (let r = n - 3; r >= 1; r--) { pr[len] = r; pc[len++] = 0; }
  }
  let sIdx = 0;
  for (let i = 0; i < sz; i++) {
    if (pr[i] === wantR && pc[i] === wantC) { sIdx = i; break; }
  }
  const ob = Buffer.allocUnsafe((sz + 1) * 14 + 32);
  let op = ob.write(bestSum + '\n' + (sz + 1) + '\n');
  function writeNum(val) {
    if (val === 0) { ob[op++] = 48; return; }
    let d0 = val, p = 0;
    const tmp = [];
    while (d0 > 0) { tmp[p++] = 48 + (d0 % 10); d0 = (d0 / 10) | 0; }
    for (let k = p - 1; k >= 0; k--) ob[op++] = tmp[k];
  }
  for (let i = sIdx; i < sz; i++) {
    writeNum(pr[i]); ob[op++] = 32; writeNum(pc[i]); ob[op++] = 10;
  }
  for (let i = 0; i <= sIdx; i++) {
    writeNum(pr[i]); ob[op++] = 32; writeNum(pc[i]); ob[op++] = 10;
  }
  chunks.push(ob.toString('ascii', 0, op));
}
process.stdout.write(chunks.join(''));
