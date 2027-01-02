const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readBigInt = () => BigInt(readLine().trim());

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const ODD_PRIMES = [
  3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n,
  37n, 41n, 43n, 47n, 53n, 59n, 61n, 67n, 71n, 73n
];

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readBigInt();
    if ((n & 1n) === 0n) {
      print(`${n * 2n} ${n}`);
    } else {
      let p = 3n;
      for (let i = 0; i < ODD_PRIMES.length; i++) {
        if (n % ODD_PRIMES[i] !== 0n) {
          p = ODD_PRIMES[i];
          break;
        }
      }
      print(`${n * p} ${n * (p - 1n)}`);
    }
  }
}

solve();
printAll();
