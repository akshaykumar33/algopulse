const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function gcd(a, b) {
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function addFrac(aNum, aDen, bNum, bDen) {
  let num = aNum * bDen + bNum * aDen;
  let den = aDen * bDen;
  const d = gcd(num, den);
  return [num / d, den / d];
}

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const queries = new Int32Array(T);
  let maxN = 2;
  for (let i = 0; i < T; i++) {
    const v = parseInt(tokens[ptr++], 10);
    queries[i] = v;
    if (v > maxN) maxN = v;
  }

  const fact = new Array(maxN + 1);
  fact[0] = 1n;
  for (let i = 1; i <= maxN; i++) fact[i] = fact[i - 1] * BigInt(i);

  const E = new Array(maxN + 1);
  let sNum = 0n;
  let sDen = 1n;
  let tNum = 0n;
  let tDen = 1n;

  for (let n = 2; n <= maxN; n++) {
    const g = fact[n - 2] * BigInt(n * n - 3 * n + 3);
    const num = fact[n] * sDen + sNum;
    const den = sDen * (fact[n] - g);
    const d = gcd(num, den);
    const en = num / d;
    const ed = den / d;
    E[n] = [en, ed];

    const termNum = g * en;
    const termDen = ed;
    const dTerm = gcd(termNum, termDen);
    const tn = termNum / dTerm;
    const td = termDen / dTerm;

    const [nsNum, nsDen] = addFrac(sNum, sDen, tNum, tDen);
    const [ns2Num, ns2Den] = addFrac(nsNum, nsDen, 2n * tn, td);
    sNum = ns2Num;
    sDen = ns2Den;

    const [ntNum, ntDen] = addFrac(tNum, tDen, tn, td);
    tNum = ntNum;
    tDen = ntDen;
  }

  const out = [];
  for (let i = 0; i < T; i++) {
    const [num, den] = E[queries[i]];
    out.push(den === 1n ? num.toString() : num.toString() + '/' + den.toString());
  }
  console.log(out.join('\n'));
}

solve();
