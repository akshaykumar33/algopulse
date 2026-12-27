const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function extGcd(a, b) {
  let oldR = a, r = b;
  let oldS = 1, s = 0;
  let oldT = 0, t = 1;
  while (r !== 0) {
    const q = Math.floor(oldR / r);
    const nr = oldR - q * r;
    oldR = r;
    r = nr;
    const ns = oldS - q * s;
    oldS = s;
    s = ns;
    const nt = oldT - q * t;
    oldT = t;
    t = nt;
  }
  return [oldR, oldS, oldT];
}

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const X = readInt();
    const Y = readInt();
    const cN = readInt();
    const cS = readInt();
    const cE = readInt();
    const cW = readInt();
    const P = readInt();

    const rem = P - Y * cN - X * cE;
    if (rem < 0) {
      print(-1);
      continue;
    }
    const a = cN + cS;
    const b = cE + cW;
    const [g, x0, y0] = extGcd(a, b);
    if (rem % g !== 0) {
      print(-1);
      continue;
    }
    const ap = a / g;
    const bp = b / g;
    const rp = rem / g;
    const s0 = x0 * rp;
    const w0 = y0 * rp;
    const kMin = Math.ceil(-s0 / bp);
    const kMax = Math.floor(w0 / ap);
    if (kMin > kMax) {
      print(-1);
      continue;
    }
    const k = bp >= ap ? kMin : kMax;
    const s = s0 + k * bp;
    const w = w0 - k * ap;
    print(X + Y + 2 * (s + w));
  }
}

solve();
printAll();
