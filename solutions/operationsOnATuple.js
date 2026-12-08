const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
function isSolved(ps, ts) {
  return ps[0] === ts[0] && ps[1] === ts[1] && ps[2] === ts[2];
}
function canOne(ps, ts) {
  const idx = [];
  for (let i = 0; i < 3; i++) if (ps[i] !== ts[i]) idx.push(i);
  if (idx.length <= 1) return true;
  const d0 = ts[idx[0]] - ps[idx[0]];
  if (idx.every(i => ts[i] - ps[i] === d0)) return true;
  const p0 = ps[idx[0]], t0 = ts[idx[0]];
  if (p0 !== 0n && t0 % p0 === 0n) {
    const m0 = t0 / p0;
    if (idx.every(i => ps[i] * m0 === ts[i])) return true;
  }
  return false;
}
function canTwo(ps, ts) {
  if (canOne(ps, ts)) return true;
  for (let i = 0; i < 3; i++) {
    const diffs = [ts[i] - ps[i]];
    const mults = [];
    if (ps[i] !== 0n && ts[i] % ps[i] === 0n) mults.push(ts[i] / ps[i]);
    if (ts[i] === 0n) mults.push(0n);
    for (let mask = 1; mask < 8; mask++) {
      for (const d of diffs) {
        const np = ps.slice();
        for (let b = 0; b < 3; b++) if ((mask >> b) & 1) np[b] += d;
        if (canOne(np, ts)) return true;
      }
      for (const m of mults) {
        const np = ps.slice();
        for (let b = 0; b < 3; b++) if ((mask >> b) & 1) np[b] *= m;
        if (canOne(np, ts)) return true;
      }
      for (const d of diffs) {
        const nt = ts.slice();
        for (let b = 0; b < 3; b++) if ((mask >> b) & 1) nt[b] -= d;
        if (canOne(ps, nt)) return true;
      }
      for (const m of mults) {
        if (m === 0n) {
          let okZero = true;
          const subP = [], subT = [];
          for (let b = 0; b < 3; b++) {
            if ((mask >> b) & 1) {
              if (ts[b] !== 0n) okZero = false;
            } else {
              subP.push(ps[b]);
              subT.push(ts[b]);
            }
          }
          if (okZero) {
            if (subP.length <= 1) return true;
            if (subT[0] - subP[0] === subT[1] - subP[1]) return true;
            if (subP[0] !== 0n && subT[0] % subP[0] === 0n && subP[1] * (subT[0] / subP[0]) === subT[1]) return true;
          }
        } else {
          let okDiv = true;
          const nt = ts.slice();
          for (let b = 0; b < 3; b++) {
            if ((mask >> b) & 1) {
              if (nt[b] % m !== 0n) { okDiv = false; break; }
              nt[b] /= m;
            }
          }
          if (okDiv && canOne(ps, nt)) return true;
        }
      }
    }
  }
  for (let i = 0; i < 3; i++) {
    for (let j = i + 1; j < 3; j++) {
      const den = ps[i] - ps[j];
      const num = ts[i] - ts[j];
      if (den !== 0n && num % den === 0n) {
        const k = num / den;
        const cAdd = ts[i] - ps[i] * k;
        if ([0, 1, 2].every(z => ps[z] * k + cAdd === ts[z])) return true;
        if (k !== 0n && ts[i] % k === 0n) {
          const dAdd = ts[i] / k - ps[i];
          if ([0, 1, 2].every(z => (ps[z] + dAdd) * k === ts[z])) return true;
        }
      }
    }
  }
  return false;
}
for (let tc = 0; tc < t; tc++) {
  const ps = [BigInt(data[ptr++]), BigInt(data[ptr++]), BigInt(data[ptr++])];
  const ts = [BigInt(data[ptr++]), BigInt(data[ptr++]), BigInt(data[ptr++])];
  if (isSolved(ps, ts)) out.push(0);
  else if (canOne(ps, ts)) out.push(1);
  else if (canTwo(ps, ts)) out.push(2);
  else out.push(3);
}
console.log(out.join('\n'));
