const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function sieve(limit) {
  const isComp = new Uint8Array(limit + 1);
  const primes = [];
  for (let i = 2; i <= limit; i++) {
    if (!isComp[i]) {
      primes.push(i);
      if (i * i <= limit) {
        for (let j = i * i; j <= limit; j += i) isComp[j] = 1;
      }
    }
  }
  return primes;
}

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const A = readInt();
  const B = readInt();
  const len = B - A + 1;
  const limit = Math.floor(Math.sqrt(B)) + 1;
  const primes = sieve(limit);

  const rem = new Float64Array(len);
  const exps = new Array(len);
  for (let i = 0; i < len; i++) {
    rem[i] = A + i;
    exps[i] = [];
  }

  for (let pi = 0; pi < primes.length; pi++) {
    const p = primes[pi];
    if (p * p > B) break;
    const start = Math.ceil(A / p) * p;
    for (let x = start; x <= B; x += p) {
      const idx = x - A;
      let v = rem[idx];
      let e = 0;
      while (v % p === 0) {
        v /= p;
        e++;
      }
      if (e > 0) {
        rem[idx] = v;
        exps[idx].push(e);
      }
    }
  }

  let total = 0;
  for (let i = 0; i < len; i++) {
    const eArr = exps[i];
    if (rem[i] > 1) eArr.push(1);
    if (eArr.length === 0) continue;

    let d = 1;
    for (let j = 0; j < eArr.length; j++) d *= eArr[j] + 1;

    let score = 0;
    while (true) {
      score += d;
      let best = -1;
      let bestE = 0;
      for (let j = 0; j < eArr.length; j++) {
        if (eArr[j] > bestE) {
          bestE = eArr[j];
          best = j;
        }
      }
      if (best === -1) break;
      d = (d / (bestE + 1)) * bestE;
      eArr[best] = bestE - 1;
    }
    total += score - 1;
  }

  print(total);
}

solve();
printAll();
