const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = input.length;

function nextInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && input.charCodeAt(pos) > 32) {
    res = res * 10 + (input.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const k = nextInt();
    const arr = new Int32Array(k);
    for (let i = 0; i < k; i++) arr[i] = nextInt();
    arr.sort();
    let reach = 0n;
    let prev = 0n;
    let miss = -1n;
    for (let i = 0; i < k; i++) {
      const m = BigInt(arr[i]);
      if (m > prev + 1n) {
        if (prev + 1n > reach + 1n) {
          miss = reach + 1n;
          break;
        }
        const cnt = m - prev - 1n;
        reach += (cnt * (prev + m)) / 2n;
      }
      prev = m;
    }
    if (miss === -1n) {
      const bigN = BigInt(n);
      if (bigN > prev) {
        if (prev + 1n > reach + 1n) {
          miss = reach + 1n;
        } else {
          const cnt = bigN - prev;
          reach += (cnt * (prev + 1n + bigN)) / 2n;
          miss = reach + 1n;
        }
      } else {
        miss = reach + 1n;
      }
    }
    print((miss & 1n) === 1n ? 'Chef' : 'Mom');
  }
}

solve();
printAll();
