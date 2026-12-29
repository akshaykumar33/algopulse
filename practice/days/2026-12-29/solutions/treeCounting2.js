const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007;

function mulMod(a, b) {
  return ((((a * (b >>> 15)) % MOD) * 32768) + a * (b & 32767)) % MOD;
}

function powMod(base, exp) {
  let res = 1;
  let b = base % MOD;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = mulMod(res, b);
    b = mulMod(b, b);
    e = Math.floor(e / 2);
  }
  return res;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const n = readInt();
  const k = readInt();
  if (n === 1) {
    print(k === 1 ? 1 : 0);
    return;
  }
  const t1 = powMod(k * n, n - 2);
  const t2 = powMod(k * (n - 1), n * (k - 1));
  print(mulMod(t1, t2));
}

solve();
printAll();
