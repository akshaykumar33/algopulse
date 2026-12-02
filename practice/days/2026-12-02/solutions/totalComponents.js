const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAX = 10000000;
const isComp = new Uint8Array(MAX + 1);
const primes = new Int32Array(670000);
const pi = new Int32Array(MAX + 1);

function buildSieve() {
  let pCnt = 0;
  for (let i = 2; i <= MAX; i++) {
    if (!isComp[i]) primes[pCnt++] = i;
    for (let j = 0; j < pCnt; j++) {
      const p = primes[j];
      const m = i * p;
      if (m > MAX) break;
      isComp[m] = 1;
      if (i % p === 0) break;
    }
  }
  for (let i = 2; i <= MAX; i++) {
    pi[i] = pi[i - 1] + (isComp[i] ^ 1);
  }
}

function solve() {
  buildSieve();
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    if (n === 2) {
      print(1);
    } else if (n === 3) {
      print(2);
    } else {
      print(1 + pi[n] - pi[n >> 1]);
    }
  }
}

solve();
printAll();
