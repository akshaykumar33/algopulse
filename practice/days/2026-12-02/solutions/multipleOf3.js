const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readInt = () => parseInt(tokens[idx++], 10);
const readBigInt = () => BigInt(tokens[idx++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const k = readBigInt();
    const d0 = readInt();
    const d1 = readInt();
    const s = d0 + d1;
    if (k === 2n) {
      print(s % 3 === 0 ? 'YES' : 'NO');
      continue;
    }
    const d2 = s % 10;
    const s2 = s + d2;
    let total = BigInt(s2);
    let cur = s2 % 10;
    if (cur !== 0) {
      const rem = k - 3n;
      const cycles = rem / 4n;
      const left = Number(rem % 4n);
      total += cycles * 20n;
      for (let i = 0; i < left; i++) {
        total += BigInt(cur);
        cur = (cur * 2) % 10;
      }
    }
    print(total % 3n === 0n ? 'YES' : 'NO');
  }
}

solve();
printAll();
