const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

const readToken = () => {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  const start = pos;
  while (pos < len && input.charCodeAt(pos) > 32) pos++;
  return input.slice(start, pos);
};

const readInt = () => parseInt(readToken(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function parseScaled(s) {
  let neg = false;
  let i = 0;
  if (s[0] === '-') {
    neg = true;
    i = 1;
  } else if (s[0] === '+') {
    i = 1;
  }
  let intPart = 0;
  let fracPart = 0;
  let fracDigits = 0;
  let seenDot = false;
  for (; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c === 46) {
      seenDot = true;
    } else if (!seenDot) {
      intPart = intPart * 10 + (c - 48);
    } else if (fracDigits < 2) {
      fracPart = fracPart * 10 + (c - 48);
      fracDigits++;
    }
  }
  while (fracDigits < 2) {
    fracPart *= 10;
    fracDigits++;
  }
  const val = BigInt(intPart * 100 + fracPart);
  return neg ? -val : val;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const ks = new Array(n);
    const cs = new Array(n);
    const kScaled = new Array(n);
    for (let i = 0; i < n; i++) {
      const tok = readToken();
      kScaled[i] = parseScaled(tok);
      ks[i] = Number(kScaled[i]) / 100;
    }
    let sScaled = 0n;
    for (let i = 0; i < n; i++) {
      const tok = readToken();
      const cVal = parseScaled(tok);
      cs[i] = Number(cVal) / 100;
      sScaled += kScaled[i] * cVal;
    }
    if (sScaled < 0n) {
      print('-1');
      continue;
    }
    if (sScaled === 0n) {
      const res = new Array(n + 1);
      res[0] = '0.0000000000';
      for (let i = 0; i < n; i++) res[i + 1] = (-cs[i]).toFixed(10);
      print(res.join(' '));
      continue;
    }
    const sReal = Number(sScaled) / 10000;
    let r = 0;
    for (let i = 0; i < n; i++) r += 1 / ks[i];
    const f = Math.sqrt(sReal * r);
    const ratio = sReal / r;
    const res = new Array(n + 1);
    res[0] = f.toFixed(10);
    for (let i = 0; i < n; i++) {
      const xi = ratio / (ks[i] * ks[i]) - cs[i];
      res[i + 1] = xi.toFixed(10);
    }
    print(res.join(' '));
  }
}

solve();
printAll();
