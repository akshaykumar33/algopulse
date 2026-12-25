const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);
const readBigInt = () => BigInt(input[inputIndex++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAX_DEL = 9876543210n;

const perm = Array.from({ length: 11 }, () => new Int32Array(11));
for (let n = 0; n <= 10; n++) {
  perm[n][0] = 1;
  for (let k = 1; k <= n; k++) {
    perm[n][k] = perm[n][k - 1] * (n - k + 1);
  }
}

const prefLen = new Int32Array(11);
for (let len = 1; len <= 10; len++) {
  prefLen[len] = prefLen[len - 1] + 9 * perm[9][len - 1];
}

function countUpTo(x) {
  if (x <= 0) return 0;
  const s = String(x);
  const len = s.length;
  let res = prefLen[len - 1];
  let used = 0;
  let ok = true;
  for (let i = 0; i < len; i++) {
    const d = s.charCodeAt(i) - 48;
    const start = i === 0 ? 1 : 0;
    let choices = 0;
    for (let c = start; c < d; c++) {
      if ((used & (1 << c)) === 0) choices++;
    }
    res += choices * perm[10 - (i + 1)][len - 1 - i];
    if ((used & (1 << d)) !== 0) {
      ok = false;
      break;
    }
    used |= 1 << d;
  }
  if (ok) res++;
  return res;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const lBig = readBigInt();
    let rBig = readBigInt();
    if (lBig > MAX_DEL) {
      print(0);
      continue;
    }
    if (rBig > MAX_DEL) rBig = MAX_DEL;
    const l = Number(lBig);
    const r = Number(rBig);
    print(countUpTo(r) - countUpTo(l - 1));
  }
}

solve();
printAll();
