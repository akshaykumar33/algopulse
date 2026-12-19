'use strict';
const fs = require('fs');
function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt(), m = nextInt();
  const map = new Map();
  for (let i = 0; i < n; i++) {
    const id = nextInt(), attr = nextInt(), val = nextInt(), p = nextInt();
    const key = id * 1000001 + attr;
    const prev = map.get(key);
    if (!prev || p >= prev[1]) map.set(key, [val, p]);
  }
  const out = [];
  for (let i = 0; i < m; i++) {
    const id = nextInt(), attr = nextInt();
    out.push(map.get(id * 1000001 + attr)[0]);
  }
  console.log(out.join('\n'));
}
solve();

