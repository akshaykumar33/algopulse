const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  let t = parseInt(tokens[ptr++], 10);
  const s = tokens[ptr++];

  const dot = s.indexOf('.');
  const intDigits = new Int32Array(dot);
  for (let i = 0; i < dot; i++) intDigits[i] = s.charCodeAt(i) - 48;

  const flen = n - dot - 1;
  const fracDigits = new Int32Array(flen);
  let firstGe5 = -1;
  for (let i = 0; i < flen; i++) {
    const d = s.charCodeAt(dot + 1 + i) - 48;
    fracDigits[i] = d;
    if (firstGe5 === -1 && d >= 5) firstGe5 = i;
  }

  if (firstGe5 === -1) {
    console.log(s);
    return;
  }

  let len = flen;
  let k = firstGe5;
  let intCarry = 0;
  while (k >= 0 && t > 0 && fracDigits[k] >= 5) {
    t--;
    len = k;
    if (k === 0) {
      intCarry = 1;
      break;
    }
    k--;
    fracDigits[k]++;
  }

  let intStr = '';
  if (intCarry) {
    for (let i = dot - 1; i >= 0; i--) {
      const v = intDigits[i] + intCarry;
      if (v >= 10) {
        intDigits[i] = v - 10;
        intCarry = 1;
      } else {
        intDigits[i] = v;
        intCarry = 0;
        break;
      }
    }
    const chars = [];
    if (intCarry) chars.push('1');
    for (let i = 0; i < dot; i++) chars.push(String.fromCharCode(48 + intDigits[i]));
    intStr = chars.join('');
  } else {
    intStr = s.slice(0, dot);
  }

  while (len > 0 && fracDigits[len - 1] === 0) len--;
  if (len === 0) {
    console.log(intStr);
  } else {
    const fchars = new Array(len);
    for (let i = 0; i < len; i++) fchars[i] = String.fromCharCode(48 + fracDigits[i]);
    console.log(intStr + '.' + fchars.join(''));
  }
}

solve();
