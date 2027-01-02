const fs = require('fs');
const s = fs.readFileSync(0, 'utf8').trim();

function solve() {
  const n = s.length;
  const size = 1 << 21;
  const mask = size - 1;
  const keys = new Float64Array(size);
  const vals = new Int32Array(size);
  const used = new Uint8Array(size);
  const base = 2000003;
  const off = n + 1;

  let c0 = 0;
  let c1 = 0;
  let c2 = 0;
  let ans = 0;

  let h0 = (Math.imul(off, 1000003) ^ Math.imul(off, 1000033)) & mask;
  used[h0] = 1;
  keys[h0] = off * base + off;
  vals[h0] = 1;

  for (let i = 0; i < n; i++) {
    const ch = s.charCodeAt(i);
    if (ch === 65) c0++;
    else if (ch === 66) c1++;
    else if (ch === 67) c2++;
    const dx = c0 - c1 + off;
    const dy = c0 - c2 + off;
    const key = dx * base + dy;
    let slot = (Math.imul(dx, 1000003) ^ Math.imul(dy, 1000033)) & mask;
    while (used[slot] && keys[slot] !== key) {
      slot = (slot + 1) & mask;
    }
    if (used[slot]) {
      ans += vals[slot];
      vals[slot]++;
    } else {
      used[slot] = 1;
      keys[slot] = key;
      vals[slot] = 1;
    }
  }
  console.log(ans);
}

solve();
