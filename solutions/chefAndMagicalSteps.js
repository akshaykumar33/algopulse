const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function readInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len) {
    const c = buf[pos];
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    pos++;
  }
  return num;
}

const MAXN = 10000000;
const pref = new Int32Array(MAXN + 1);
pref.fill(1);
pref[0] = 0;
pref[1] = 0;
for (let i = 2; i * i <= MAXN; i++) {
  if (pref[i] === 1) {
    for (let j = i * i; j <= MAXN; j += i) {
      pref[j] = 0;
    }
  }
}
for (let i = 1; i <= MAXN; i++) {
  pref[i] += pref[i - 1];
}

function solve() {
  const T = readInt();
  const out = new Array(T);
  for (let t = 0; t < T; t++) {
    const x = readInt();
    const y = readInt();
    out[t] = (y - x) - (pref[y] - pref[x + 1]);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
