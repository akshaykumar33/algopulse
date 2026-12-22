const fs = require('fs');
const buf = fs.readFileSync(0);
const bufLen = buf.length;
let pos = 0;

function readInt() {
  while (pos < bufLen && buf[pos] <= 32) pos++;
  let neg = 1;
  if (pos < bufLen && buf[pos] === 45) {
    neg = -1;
    pos++;
  }
  let num = 0;
  while (pos < bufLen && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num * neg;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (bufLen === 0) return;
  const n = readInt();
  const q = readInt();

  let sz = 1;
  while (sz < n) sz <<= 1;
  const size = sz << 1;
  const t00 = new Float64Array(size);
  const t01 = new Float64Array(size);
  const t10 = new Float64Array(size);
  const t11 = new Float64Array(size);
  const NEG = -1e18;

  for (let i = 0; i < sz; i++) {
    const idx = sz + i;
    t00[idx] = 0;
    t11[idx] = 0;
    if (i < n) {
      const v = readInt();
      t01[idx] = -v;
      t10[idx] = v;
    } else {
      t01[idx] = NEG;
      t10[idx] = NEG;
    }
  }

  for (let i = sz - 1; i >= 1; i--) {
    const l = i << 1;
    const r = l | 1;
    const a00 = t00[l], a01 = t01[l], a10 = t10[l], a11 = t11[l];
    const b00 = t00[r], b01 = t01[r], b10 = t10[r], b11 = t11[r];

    const c00a = a00 + b00;
    const c00b = a01 + b10;
    t00[i] = c00a > c00b ? c00a : c00b;

    const c01a = a00 + b01;
    const c01b = a01 + b11;
    t01[i] = c01a > c01b ? c01a : c01b;

    const c10a = a10 + b00;
    const c10b = a11 + b10;
    t10[i] = c10a > c10b ? c10a : c10b;

    const c11a = a10 + b01;
    const c11b = a11 + b11;
    t11[i] = c11a > c11b ? c11a : c11b;
  }

  for (let qi = 0; qi < q; qi++) {
    let l = readInt() - 1 + sz;
    let r = readInt() - 1 + sz;

    let l00 = 0, l01 = NEG, l10 = NEG, l11 = 0;
    let r00 = 0, r01 = NEG, r10 = NEG, r11 = 0;

    while (l <= r) {
      if (l & 1) {
        const b00 = t00[l], b01 = t01[l], b10 = t10[l], b11 = t11[l];
        const x00 = l00 + b00, y00 = l01 + b10;
        const x01 = l00 + b01, y01 = l01 + b11;
        const x10 = l10 + b00, y10 = l11 + b10;
        const x11 = l10 + b01, y11 = l11 + b11;
        l00 = x00 > y00 ? x00 : y00;
        l01 = x01 > y01 ? x01 : y01;
        l10 = x10 > y10 ? x10 : y10;
        l11 = x11 > y11 ? x11 : y11;
        l++;
      }
      if (!(r & 1)) {
        const a00 = t00[r], a01 = t01[r], a10 = t10[r], a11 = t11[r];
        const x00 = a00 + r00, y00 = a01 + r10;
        const x01 = a00 + r01, y01 = a01 + r11;
        const x10 = a10 + r00, y10 = a11 + r10;
        const x11 = a10 + r01, y11 = a11 + r11;
        r00 = x00 > y00 ? x00 : y00;
        r01 = x01 > y01 ? x01 : y01;
        r10 = x10 > y10 ? x10 : y10;
        r11 = x11 > y11 ? x11 : y11;
        r--;
      }
      l >>= 1;
      r >>= 1;
    }

    const f00a = l00 + r00, f00b = l01 + r10;
    const f01a = l00 + r01, f01b = l01 + r11;
    const f00 = f00a > f00b ? f00a : f00b;
    const f01 = f01a > f01b ? f01a : f01b;
    print(f00 > f01 ? f00 : f01);
  }
}

solve();
printAll();
