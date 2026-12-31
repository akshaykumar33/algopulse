const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);
const readBigInt = () => BigInt(input[inputIndex++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const isPrime = (n) => {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
};

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = readBigInt();

    const seen = new Set();
    let ok = true;
    for (let i = 0; i < n; i++) {
      if (seen.has(a[i])) {
        ok = false;
        break;
      }
      seen.add(a[i]);
    }

    if (ok) {
      const limit = Math.floor(n / 2);
      for (let p = 2; p <= limit; p++) {
        if (!isPrime(p)) continue;
        const cnt = new Int32Array(p);
        const bp = BigInt(p);
        for (let i = 0; i < n; i++) {
          cnt[Number(a[i] % bp)]++;
        }
        let hasValid = false;
        for (let r = 0; r < p; r++) {
          if (cnt[r] < 2) {
            hasValid = true;
            break;
          }
        }
        if (!hasValid) {
          ok = false;
          break;
        }
      }
    }

    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
