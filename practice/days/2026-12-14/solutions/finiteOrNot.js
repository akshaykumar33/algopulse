const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let ptr = 0;

  const readBig = () => {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    if (ptr >= len) return 0n;
    let d = 0;
    let hi = 0;
    let lo = 0;
    while (ptr < len) {
      const c = buf[ptr];
      if (c <= 32) break;
      if (d < 15) {
        lo = lo * 10 + (c - 48);
      } else {
        if (d === 15) {
          hi = Math.floor(lo / 1000000000);
          lo = lo % 1000000000;
        }
        hi = hi * 10 + Math.floor(lo / 100000000);
        lo = (lo % 100000000) * 10 + (c - 48);
      }
      d++;
      ptr++;
    }
    return d <= 15 ? BigInt(lo) : BigInt(hi) * 1000000000n + BigInt(lo);
  };

  const readInt = () => {
    while (ptr < len && buf[ptr] <= 32) ptr++;
    let res = 0;
    while (ptr < len) {
      const c = buf[ptr];
      if (c <= 32) break;
      res = res * 10 + (c - 48);
      ptr++;
    }
    return res;
  };

  while (ptr < len && buf[ptr] <= 32) ptr++;
  if (ptr >= len) return;
  const n = readInt();
  const out = new Array(n);

  for (let i = 0; i < n; i++) {
    const p = readBig();
    const q = readBig();
    const b = readBig();

    let cur = p % q;
    if (cur === 0n) {
      out[i] = 'Finite';
      continue;
    }

    if (q <= 67108863n) {
      const nq = Number(q);
      let nc = Number(cur);
      let np = Number(b % q);
      for (let k = 0; k < 6; k++) {
        nc = (nc * np) % nq;
        if (nc === 0) break;
        np = (np * np) % nq;
      }
      out[i] = nc === 0 ? 'Finite' : 'Infinite';
    } else {
      let pw = b % q;
      for (let k = 0; k < 6; k++) {
        cur = (cur * pw) % q;
        if (cur === 0n) break;
        pw = (pw * pw) % q;
      }
      out[i] = cur === 0n ? 'Finite' : 'Infinite';
    }
  }

  process.stdout.write(out.join('\n') + '\n');
}

solve();
