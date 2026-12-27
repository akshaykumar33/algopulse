const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readString = () => input[inputIndex++];
const readInt = () => parseInt(readString(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;
const pow2 = new Int32Array(100005);
pow2[0] = 1;
for (let i = 1; i < pow2.length; i++) {
  pow2[i] = (pow2[i - 1] * 2) % MOD;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const s = readString();
    let target = 0;
    for (let i = 0; i < 10; i++) {
      if (s.charCodeAt(i) === 119) target |= 1 << i;
    }
    const n = readInt();
    const basis = new Int32Array(10);
    let rank = 0;
    for (let i = 0; i < n; i++) {
      const f = readString();
      let mask = 0;
      for (let j = 0; j < 10; j++) {
        if (f.charCodeAt(j) === 43) mask |= 1 << j;
      }
      for (let b = 9; b >= 0; b--) {
        if ((mask & (1 << b)) === 0) continue;
        if (basis[b] === 0) {
          basis[b] = mask;
          rank++;
          break;
        }
        mask ^= basis[b];
      }
    }
    let rem = target;
    for (let b = 9; b >= 0; b--) {
      if ((rem & (1 << b)) === 0) continue;
      if (basis[b] === 0) {
        rem = -1;
        break;
      }
      rem ^= basis[b];
    }
    if (rem === 0) {
      print(pow2[n - rank]);
    } else {
      print(0);
    }
  }
}

solve();
printAll();
