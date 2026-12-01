const fs = require('fs');

const MAX = 5000001;
const isComp = new Uint8Array(MAX);
isComp[0] = 1;
isComp[1] = 1;
for (let p = 2; p * p < MAX; p++) {
  if (!isComp[p]) {
    for (let i = p * p; i < MAX; i += p) isComp[i] = 1;
  }
}
const pref = new Float64Array(MAX);
let sum = 0;
for (let i = 2; i < MAX; i++) {
  if (!isComp[i]) sum += i;
  pref[i] = sum;
}

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!input.length || !input[0]) return;
  let ptr = 0;
  const T = parseInt(input[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    let m = parseInt(input[ptr++], 10);
    let n = parseInt(input[ptr++], 10);
    if (m < 1) m = 1;
    if (n >= MAX) n = MAX - 1;
    out.push(m > n ? '0' : String(pref[n] - pref[m - 1]));
  }
  console.log(out.join('\n'));
}

solve();
