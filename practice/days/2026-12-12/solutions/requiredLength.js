const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const readBigInt = () => BigInt(tokens[ptr++]);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens[0] === '') return;
  const n = readInt();
  const x = readBigInt();
  let target = 1n;
  for (let i = 1; i < n; i++) target *= 10n;
  if (x >= target) {
    print(0);
    return;
  }
  const vis = new Set([x]);
  const qx = [x];
  const qd = [0];
  let head = 0;
  while (head < qx.length) {
    const cur = qx[head];
    const d = qd[head++];
    let tmp = cur;
    let mask = 0;
    while (tmp > 0n) {
      mask |= 1 << Number(tmp % 10n);
      tmp /= 10n;
    }
    for (let dig = 9; dig >= 2; dig--) {
      if ((mask >> dig) & 1) {
        const nxt = cur * BigInt(dig);
        if (nxt >= target) {
          print(d + 1);
          return;
        }
        if (!vis.has(nxt)) {
          vis.add(nxt);
          qx.push(nxt);
          qd.push(d + 1);
        }
      }
    }
  }
  print(-1);
}

solve();
printAll();
