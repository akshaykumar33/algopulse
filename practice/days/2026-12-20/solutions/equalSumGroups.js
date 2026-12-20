const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const out = [];
const T = Number(input[ptr++]);

for (let t = 0; t < T; t++) {
  const n = Number(input[ptr++]);
  const k = Number(input[ptr++]);
  const raw = [];
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const v = Number(input[ptr++]);
    raw.push(v);
    sum += v;
  }

  if (n < k || sum % k !== 0) {
    out.push('no');
    continue;
  }
  const target = sum / k;
  if (target === 0) {
    out.push('yes');
    continue;
  }

  const a = [];
  for (let i = 0; i < n; i++) {
    if (raw[i] > 0) a.push(raw[i]);
  }
  const m = a.length;
  if (m < k) {
    out.push('no');
    continue;
  }
  a.sort((x, y) => y - x);
  if (a[0] > target) {
    out.push('no');
    continue;
  }

  const full = (1 << m) - 1;
  const dead = new Uint8Array(1 << m);

  function dfs(mask, rem, bucketsLeft) {
    if (bucketsLeft === 0) return true;
    if (dead[mask]) return false;

    const avail = full ^ mask;
    if (rem === target) {
      const first = avail & -avail;
      const i = 31 - Math.clz32(first);
      if (a[i] === target) {
        if (dfs(mask | first, target, bucketsLeft - 1)) return true;
      } else {
        if (dfs(mask | first, target - a[i], bucketsLeft)) return true;
      }
      dead[mask] = 1;
      return false;
    }

    let prev = -1;
    let bits = avail;
    while (bits !== 0) {
      const lsb = bits & -bits;
      bits ^= lsb;
      const i = 31 - Math.clz32(lsb);
      const val = a[i];
      if (val > rem || val === prev) continue;
      prev = val;
      if (val === rem) {
        if (dfs(mask | lsb, target, bucketsLeft - 1)) return true;
      } else {
        if (dfs(mask | lsb, rem - val, bucketsLeft)) return true;
      }
    }

    dead[mask] = 1;
    return false;
  }

  out.push(dfs(0, target, k) ? 'yes' : 'no');
}

console.log(out.join('\n'));
