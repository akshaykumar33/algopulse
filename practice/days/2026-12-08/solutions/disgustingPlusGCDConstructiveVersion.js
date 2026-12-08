const fs = require('fs');
const MAXP = 100100;
const isComp = new Uint8Array(MAXP + 1);
for (let i = 2; i * i <= MAXP; i++) {
  if (!isComp[i]) {
    for (let j = i * i; j <= MAXP; j += i) isComp[j] = 1;
  }
}
const nextPrime = new Int32Array(MAXP + 1);
let lastP = MAXP;
for (let i = MAXP; i >= 2; i--) {
  if (!isComp[i]) lastP = i;
  nextPrime[i] = lastP;
}
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const res = new Array(n);
  for (let i = 0; i < n; i++) res[i] = nextPrime[+data[ptr++]];
  out.push(res.join(' '));
}
console.log(out.join('\n'));
