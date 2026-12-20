const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const out = [];
const T = Number(input[ptr++]);

for (let t = 1; t <= T; t++) {
  const M = Number(input[ptr++]);
  const N = Number(input[ptr++]);
  const limit = M + 1;
  const arr = new Float64Array(N + 1);
  const bit = new Float64Array(N + 1);

  for (let i = 1; i <= N; i++) {
    const v = Number(input[ptr++]) + 1;
    arr[i] = v;
    bit[i] += v;
    const p = i + (i & -i);
    if (p <= N) bit[p] += bit[i];
  }

  let maxPow = 1;
  while ((maxPow << 1) <= N) maxPow <<= 1;

  function add(i, delta) {
    for (; i <= N; i += i & -i) bit[i] += delta;
  }

  function prefSum(i) {
    let s = 0;
    for (; i > 0; i -= i & -i) s += bit[i];
    return s;
  }

  function findNext(cur) {
    const target = prefSum(cur - 1) + limit;
    let idx = 0;
    let s = 0;
    for (let step = maxPow; step > 0; step >>= 1) {
      const nxt = idx + step;
      if (nxt <= N && s + bit[nxt] <= target) {
        idx = nxt;
        s += bit[nxt];
      }
    }
    return idx;
  }

  const lineEnds = [];
  let dirty = true;

  function rebuild() {
    lineEnds.length = 0;
    let cur = 1;
    while (cur <= N) {
      const r = findNext(cur);
      lineEnds.push(r);
      cur = r + 1;
    }
    dirty = false;
  }

  out.push('Case #' + t + ':');
  while (ptr < input.length) {
    const op = input[ptr++];
    if (op === 'E') break;
    if (op === 'C') {
      const i = Number(input[ptr++]);
      const l = Number(input[ptr++]) + 1;
      const delta = l - arr[i];
      if (delta !== 0) {
        arr[i] = l;
        add(i, delta);
        dirty = true;
      }
    } else if (op === 'I') {
      const q = Number(input[ptr++]);
      if (dirty) rebuild();
      let lo = 0;
      let hi = lineEnds.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (lineEnds[mid] >= q) hi = mid;
        else lo = mid + 1;
      }
      out.push(lo + 1);
    }
  }
  out.push('');
}

console.log(out.join('\n'));
