const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const k = +data[ptr++];
  const p = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) p[i] = +data[ptr++];
  const ops = [];
  const swaps2 = [];
  for (let i = 1; i <= n; i++) {
    while (p[i] !== i) {
      const a = i;
      const b = p[a];
      const c = p[b];
      if (c === a) {
        if (b > a) swaps2.push([a, b]);
        break;
      }
      ops.push(a + ' ' + b + ' ' + c);
      p[a] = p[c];
      p[b] = b;
      p[c] = c;
    }
  }
  if ((swaps2.length & 1) === 1) {
    out.push('-1');
    continue;
  }
  for (let i = 0; i < swaps2.length; i += 2) {
    const [a, b] = swaps2[i];
    const [c, d] = swaps2[i + 1];
    ops.push(a + ' ' + b + ' ' + c);
    ops.push(a + ' ' + d + ' ' + c);
  }
  if (ops.length > k) {
    out.push('-1');
  } else {
    out.push(String(ops.length));
    for (let i = 0; i < ops.length; i++) out.push(ops[i]);
  }
}
console.log(out.join('\n'));
