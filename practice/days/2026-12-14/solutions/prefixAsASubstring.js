const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  const readInt = () => {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    if (ptr >= len) return 0;
    let res = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      res = res * 10 + (c - 48);
      ptr++;
    }
    return res;
  };
  const readStr = () => {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    const start = ptr;
    while (ptr < len && raw.charCodeAt(ptr) > 32) ptr++;
    return raw.slice(start, ptr);
  };

  while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
  if (ptr >= len) return;

  const t = readInt();
  const z1 = new Int32Array(2000005);
  const z2 = new Int32Array(2000005);
  const seg = new Int32Array(2100000);
  const out = [];

  const calcZ = (s, z) => {
    const n = s.length;
    z[0] = 0;
    let l = 0;
    let r = 0;
    for (let i = 1; i < n; i++) {
      let zi = 0;
      if (i <= r) {
        const rem = r - i + 1;
        zi = z[i - l] < rem ? z[i - l] : rem;
      }
      while (i + zi < n && s.charCodeAt(zi) === s.charCodeAt(i + zi)) zi++;
      z[i] = zi;
      if (i + zi - 1 > r) {
        l = i;
        r = i + zi - 1;
      }
    }
  };

  for (let tc = 0; tc < t; tc++) {
    const s1 = readStr();
    const s2 = readStr();
    const x = readStr();
    const n1 = s1.length;
    const n2 = s2.length;
    const m = x.length;

    calcZ(s1 + '#' + x, z1);
    calcZ(s2 + '#' + x, z2);

    const off1 = n1 + 1;
    const off2 = n2 + 1;

    let p = 1;
    while (p <= m) p <<= 1;
    for (let i = 0; i < m; i++) seg[p + i] = i + z2[off2 + i];
    seg[p + m] = m;
    for (let i = m + 1; i < p; i++) seg[p + i] = 0;
    for (let i = p - 1; i >= 1; i--) {
      const a = seg[i << 1];
      const b = seg[(i << 1) | 1];
      seg[i] = a > b ? a : b;
    }

    let ans = 0;
    for (let l = 0; l < m; l++) {
      let ql = p + l;
      let qr = p + l + z1[off1 + l];
      let mx = 0;
      while (ql <= qr) {
        if (ql & 1) {
          if (seg[ql] > mx) mx = seg[ql];
          ql++;
        }
        if (!(qr & 1)) {
          if (seg[qr] > mx) mx = seg[qr];
          qr--;
        }
        ql >>= 1;
        qr >>= 1;
      }
      ans += mx - l;
    }
    out.push(ans);
  }

  console.log(out.join('\n'));
}

solve();
