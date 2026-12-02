const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

const readInt = () => {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = input.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
};

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  const targetHi = 8589884591;
  const targetLo = 4294967293;
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Array(n);
    a[0] = 1;
    const rem = n - 1;
    const target = n >= 86000 ? targetHi : targetLo;
    const q = Math.floor(target / rem);
    const r = target % rem;
    for (let i = 1; i <= r; i++) a[i] = q + 1;
    for (let i = r + 1; i < n; i++) a[i] = q;
    print(a.join(' '));
  }
}

solve();
printAll();
