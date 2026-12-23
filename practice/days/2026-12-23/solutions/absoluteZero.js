const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const n = Number(data[ptr++]);
  const a = new Float64Array(n);
  let parity = -1;
  let ok = true;
  for (let i = 0; i < n; i++) {
    const v = Number(data[ptr++]);
    a[i] = v;
    const p = v & 1;
    if (parity === -1) parity = p;
    else if (parity !== p) ok = false;
  }
  if (!ok) {
    out.push('-1');
    continue;
  }
  const ops = [];
  for (let step = 0; step < 40; step++) {
    let mn = a[0];
    let mx = a[0];
    for (let i = 1; i < n; i++) {
      if (a[i] < mn) mn = a[i];
      if (a[i] > mx) mx = a[i];
    }
    if (mx === 0) break;
    const x = Math.floor((mn + mx) / 2);
    ops.push(x);
    for (let i = 0; i < n; i++) {
      const d = a[i] - x;
      a[i] = d < 0 ? -d : d;
    }
  }
  let allZero = true;
  for (let i = 0; i < n; i++) {
    if (a[i] !== 0) {
      allZero = false;
      break;
    }
  }
  if (!allZero) {
    out.push('-1');
  } else {
    out.push(String(ops.length));
    if (ops.length > 0) out.push(ops.join(' '));
  }
}

console.log(out.join('\n'));
