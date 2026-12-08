const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
function pushH(h, v) {
  h.push(v);
  let i = h.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (h[p] >= h[i]) break;
    const tmp = h[p]; h[p] = h[i]; h[i] = tmp;
    i = p;
  }
}
function popH(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length > 0) {
    h[0] = last;
    let i = 0, len = h.length;
    while (true) {
      let b = i;
      const l = (i << 1) + 1, r = l + 1;
      if (l < len && h[l] > h[b]) b = l;
      if (r < len && h[r] > h[b]) b = r;
      if (b === i) break;
      const tmp = h[i]; h[i] = h[b]; h[b] = tmp;
      i = b;
    }
  }
  return top;
}
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const m = +data[ptr++];
  const ha = [];
  const hb = [];
  for (let i = 0; i < n; i++) pushH(ha, +data[ptr++]);
  for (let i = 0; i < m; i++) pushH(hb, +data[ptr++]);
  let turn = 0;
  while (ha.length > 0 && hb.length > 0) {
    if (turn === 0) {
      const x = ha[0];
      const y = popH(hb);
      if (y > x) pushH(hb, y - x);
    } else {
      const x = hb[0];
      const y = popH(ha);
      if (y > x) pushH(ha, y - x);
    }
    turn ^= 1;
  }
  out.push(hb.length === 0 ? 'Alice' : 'Bob');
}
console.log(out.join('\n'));
