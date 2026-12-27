const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readBigIntArray = () => readLine().trim().split(/\s+/).map(BigInt);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const primes = [2n, 3n, 5n, 7n];

function countGood(x) {
  let ans = 0n;
  for (let mask = 0; mask < 16; mask++) {
    let prod = 1n;
    let bits = 0;
    for (let i = 0; i < 4; i++) {
      if ((mask >> i) & 1) {
        prod *= primes[i];
        bits++;
      }
    }
    const cnt = x / prod;
    if (bits % 2 === 0) ans += cnt;
    else ans -= cnt;
  }
  return ans;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [l, r] = readBigIntArray();
    print((countGood(r) - countGood(l - 1n)).toString());
  }
}

solve();
printAll();
