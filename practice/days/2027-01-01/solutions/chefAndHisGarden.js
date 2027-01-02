const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

const INF = 2e18;

function applyLt(h1, m1, h2, m2, bounds) {
  const diff = m2 - m1;
  const rhs = h1 - h2;
  if (diff === 0) {
    if (rhs >= 0) {
      bounds[0] = 1;
      bounds[1] = 0;
    }
  } else if (diff > 0) {
    let t;
    if (rhs >= 0) {
      t = Math.floor(rhs / diff) + 1;
    } else {
      t = 0;
    }
    if (t > bounds[0]) bounds[0] = t;
  } else {
    const posDiff = -diff;
    const posRhs = -rhs;
    if (posRhs <= 0) {
      bounds[0] = 1;
      bounds[1] = 0;
    } else {
      const t = Math.floor((posRhs - 1) / posDiff);
      if (t < bounds[1]) bounds[1] = t;
    }
  }
}

const out = [];

function solve() {
  const T = nextInt();
  const b0 = [0, INF];
  const b1 = [0, INF];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const h = new Float64Array(n);
    const m = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      h[i] = nextInt();
      m[i] = nextInt();
    }
    if (n === 1) {
      out.push('1');
      out.push('0 Inf');
      continue;
    }
    b0[0] = 0;
    b0[1] = INF;
    b1[0] = 0;
    b1[1] = INF;
    for (let i = 0; i < n - 1; i++) {
      if ((i & 1) === 0) {
        if (b0[0] <= b0[1]) applyLt(h[i], m[i], h[i + 1], m[i + 1], b0);
        if (b1[0] <= b1[1]) applyLt(h[i + 1], m[i + 1], h[i], m[i], b1);
      } else {
        if (b0[0] <= b0[1]) applyLt(h[i + 1], m[i + 1], h[i], m[i], b0);
        if (b1[0] <= b1[1]) applyLt(h[i], m[i], h[i + 1], m[i + 1], b1);
      }
    }
    const segs = [];
    if (b0[0] <= b0[1]) segs.push([b0[0], b0[1]]);
    if (b1[0] <= b1[1]) segs.push([b1[0], b1[1]]);
    if (segs.length === 2 && segs[0][0] > segs[1][0]) {
      const tmp = segs[0];
      segs[0] = segs[1];
      segs[1] = tmp;
    }
    if (segs.length === 2 && segs[1][0] <= segs[0][1] + 1) {
      segs[0][1] = segs[1][1] > segs[0][1] ? segs[1][1] : segs[0][1];
      segs.pop();
    }
    out.push(String(segs.length));
    for (let i = 0; i < segs.length; i++) {
      const l = segs[i][0];
      const r = segs[i][1] >= INF ? 'Inf' : String(segs[i][1]);
      out.push(l + ' ' + r);
    }
  }
}

solve();
console.log(out.join('\n'));
