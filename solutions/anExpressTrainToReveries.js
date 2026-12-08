const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const a = new Int32Array(n);
const b = new Int32Array(n);
for (let i = 0; i < n; i++) a[i] = +data[ptr++];
for (let i = 0; i < n; i++) b[i] = +data[ptr++];
const diff = [];
for (let i = 0; i < n; i++) {
  if (a[i] !== b[i]) diff.push(i);
}
function valid(p) {
  const seen = new Uint8Array(n + 1);
  let da = 0, db = 0;
  for (let i = 0; i < n; i++) {
    if (p[i] < 1 || p[i] > n || seen[p[i]]) return false;
    seen[p[i]] = 1;
    if (p[i] !== a[i]) da++;
    if (p[i] !== b[i]) db++;
  }
  return da === 1 && db === 1;
}
if (diff.length === 1) {
  const idx = diff[0];
  const seen = new Uint8Array(n + 1);
  for (let i = 0; i < n; i++) if (i !== idx) seen[a[i]] = 1;
  let miss = 1;
  while (seen[miss]) miss++;
  const res = Array.from(a);
  res[idx] = miss;
  console.log(res.join(' '));
} else {
  const p1 = Array.from(a);
  p1[diff[0]] = b[diff[0]];
  if (valid(p1)) {
    console.log(p1.join(' '));
  } else {
    const p2 = Array.from(a);
    p2[diff[1]] = b[diff[1]];
    console.log(p2.join(' '));
  }
}
