const fs = require('fs');
const buf = fs.readFileSync(0);
const len = buf.length;
let ptr = 0;

function readInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let val = 0;
  while (ptr < len && buf[ptr] > 32) {
    val = val * 10 + (buf[ptr++] - 48);
  }
  return val;
}

const out = [];
const T = readInt();

for (let t = 0; t < T; t++) {
  const n = readInt();
  const a = new Int32Array(n);
  let prev = 1073741824;
  for (let i = 0; i < n; i++) {
    let v = readInt();
    if (prev + 1 < v) v = prev + 1;
    a[i] = v;
    prev = v;
  }
  prev = 1073741824;
  for (let i = n - 1; i >= 0; i--) {
    if (prev + 1 < a[i]) a[i] = prev + 1;
    prev = a[i];
  }
  out.push(a.join(' '));
}

console.log(out.join('\n'));
