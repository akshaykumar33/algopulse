const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readInt = () => parseInt(tokens[idx++], 10);
const readBigInt = () => BigInt(tokens[idx++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function gcdBig(a, b) {
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readBigInt();
    const m = readInt();
    const xs = new Int32Array(m);
    const ys = new Int32Array(m);
    const order = new Int32Array(m);
    for (let i = 0; i < m; i++) {
      xs[i] = readInt();
      ys[i] = readInt();
      order[i] = i;
    }
    order.sort((a, b) => xs[b] - xs[a]);
    let lcm = 1n;
    let prevRem = n;
    let ans = 0n;
    for (let i = 0; i < m; i++) {
      const id = order[i];
      const y = BigInt(ys[id]);
      if (lcm % y === 0n) continue;
      const g = gcdBig(lcm, y);
      lcm = (lcm / g) * y;
      const rem = lcm > n ? 0n : n / lcm;
      ans += (prevRem - rem) * BigInt(xs[id]);
      prevRem = rem;
      if (prevRem === 0n) break;
    }
    print(ans.toString());
  }
}

solve();
printAll();
