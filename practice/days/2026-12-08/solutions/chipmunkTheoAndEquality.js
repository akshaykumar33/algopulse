const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const freq = new Map();
  let firstVal = 0;
  for (let i = 0; i < n; i++) {
    const v = +data[ptr++];
    if (i === 0) firstVal = v;
    freq.set(v, (freq.get(v) || 0) + 1);
  }
  const cands = new Map();
  const minD = [];
  const cnt = [];
  {
    let x = firstVal;
    let d = 0;
    let seen1 = false;
    while (true) {
      if (!cands.has(x)) {
        cands.set(x, minD.length);
        minD.push(0);
        cnt.push(0);
      }
      if (x === 1) {
        if (seen1) break;
        seen1 = true;
      }
      x = (x & 1) ? x + 1 : x >>> 1;
      d++;
    }
  }
  for (const [val, w] of freq.entries()) {
    let x = val;
    let d = 0;
    let seen1 = false;
    const hit = new Uint8Array(minD.length);
    while (true) {
      const id = cands.get(x);
      if (id !== undefined && !hit[id]) {
        hit[id] = 1;
        minD[id] += w * d;
        cnt[id] += w;
      }
      if (x === 1) {
        if (seen1) break;
        seen1 = true;
      }
      x = (x & 1) ? x + 1 : x >>> 1;
      d++;
    }
  }
  let best = Infinity;
  for (let i = 0; i < minD.length; i++) {
    if (cnt[i] === n && minD[i] < best) best = minD[i];
  }
  out.push(best);
}
console.log(out.join('\n'));
