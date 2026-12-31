const fs = require('fs');
const raw = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function mulMod(a, b, m) {
  const ah = a >>> 15;
  const al = a & 32767;
  let r = (al * b + ((ah * b) % m) * 32768) % m;
  return r < 0 ? r + m : r;
}

function solveOne(a, n, m) {
  let d = 1;
  let t = a;
  while (t >= 10) {
    t = Math.floor(t / 10);
    d++;
  }
  let r = 1;
  const base = 10 % m;
  for (let i = 0; i < d; i++) {
    r = mulMod(r, base, m);
  }
  let sum = 0;
  let pow = 1;
  let curSum = 1;
  let curPow = r;
  let rem = n;
  while (rem > 0) {
    if (rem % 2 === 1) {
      sum = (sum + mulMod(pow, curSum, m)) % m;
      pow = mulMod(pow, curPow, m);
    }
    rem = Math.floor(rem / 2);
    if (rem > 0) {
      curSum = mulMod(curSum, (1 + curPow) % m, m);
      curPow = mulMod(curPow, curPow, m);
    }
  }
  return mulMod(a % m, sum, m);
}

const out = [];
const tc = parseInt(raw[ptr++], 10);
for (let i = 0; i < tc; i++) {
  const a = Number(raw[ptr++]);
  const n = Number(raw[ptr++]);
  const m = Number(raw[ptr++]);
  out.push(solveOne(a, n, m));
}
console.log(out.join('\n'));
