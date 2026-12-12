const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAXN = 200000;
const isComp = new Uint8Array(MAXN + 1);
isComp[0] = 1;
isComp[1] = 1;
for (let i = 2; i * i <= MAXN; i++) {
  if (!isComp[i]) {
    for (let j = i * i; j <= MAXN; j += i) isComp[j] = 1;
  }
}

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    if (n === 2) {
      print('1 2');
      continue;
    }
    if (n === 3) {
      print('2 1 3');
      continue;
    }
    if (n === 4) {
      print('2 1 3 4');
      continue;
    }
    const res = new Int32Array(n);
    let idx = 0;
    res[idx++] = 2;
    res[idx++] = 1;
    res[idx++] = 3;
    res[idx++] = 5;
    const primes = [];
    const comps = [];
    for (let x = 4; x <= n; x++) {
      if (x === 5) continue;
      if (isComp[x]) comps.push(x);
      else primes.push(x);
    }
    let pi = 0;
    let ci = 0;
    if (ci < comps.length) res[idx++] = comps[ci++];
    while (pi < primes.length) {
      res[idx++] = primes[pi++];
      res[idx++] = comps[ci++];
    }
    while (ci < comps.length) {
      res[idx++] = comps[ci++];
    }
    print(res.join(' '));
  }
}

solve();
printAll();
