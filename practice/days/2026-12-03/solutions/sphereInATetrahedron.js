const fs = require('fs');

const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function heron(a, b, c) {
  const s = (a + b + c) * 0.5;
  const v = s * (s - a) * (s - b) * (s - c);
  return v > 0 ? Math.sqrt(v) : 0;
}

function solve() {
  if (ptr >= tokens.length || tokens[0] === '') return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const a = parseInt(tokens[ptr++], 10);
    const b = parseInt(tokens[ptr++], 10);
    const c = parseInt(tokens[ptr++], 10);
    const f = parseInt(tokens[ptr++], 10);
    const e = parseInt(tokens[ptr++], 10);
    const d = parseInt(tokens[ptr++], 10);

    const a2 = BigInt(a * a);
    const b2 = BigInt(b * b);
    const c2 = BigInt(c * c);
    const d2 = BigInt(d * d);
    const e2 = BigInt(e * e);
    const f2 = BigInt(f * f);

    const g00 = 2n * a2;
    const g11 = 2n * b2;
    const g22 = 2n * c2;
    const g01 = a2 + b2 - f2;
    const g02 = a2 + c2 - e2;
    const g12 = b2 + c2 - d2;

    const det2G =
      g00 * (g11 * g22 - g12 * g12) -
      g01 * (g01 * g22 - g12 * g02) +
      g02 * (g01 * g12 - g11 * g02);

    const vol = Math.sqrt(Math.max(0, Number(det2G)) / 288);
    const area = heron(a, b, f) + heron(a, c, e) + heron(b, c, d) + heron(f, e, d);
    const r = area > 0 ? (3 * vol) / area : 0;
    out.push(r.toFixed(4));
  }
  console.log(out.join('\n'));
}

solve();
