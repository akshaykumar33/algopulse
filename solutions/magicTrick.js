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

function nextBigInt() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  const start = pos;
  while (pos < len && input.charCodeAt(pos) > 32) pos++;
  return BigInt(input.slice(start, pos));
}

function nextStr() {
  while (pos < len && input.charCodeAt(pos) <= 32) pos++;
  const start = pos;
  while (pos < len && input.charCodeAt(pos) > 32) pos++;
  return input.slice(start, pos);
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (len === 0) return;
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const arr = new Array(n);
    for (let i = 0; i < n; i++) arr[i] = nextBigInt();
    const a = nextBigInt();
    const b = nextBigInt();
    const c = nextBigInt();
    const s = nextStr();
    const aMod = a % c;
    const bMod = b % c;
    let mul = 1n;
    let add = 0n;
    let l = 0;
    let r = n - 1;
    let rev = false;
    const res = new Array(n);
    for (let i = 0; i < n; i++) {
      const ch = s.charCodeAt(i);
      if (ch === 82) {
        rev = !rev;
      } else if (ch === 65) {
        add = (add + aMod) % c;
      } else {
        mul = (mul * bMod) % c;
        add = (add * bMod) % c;
      }
      const idx = rev ? r-- : l++;
      res[i] = ((mul * (arr[idx] % c) + add) % c).toString();
    }
    print(res.join(' '));
  }
}

solve();
printAll();
