const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function nextInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const MAXS = 1005;
const logFact = new Float64Array(MAXS);
for (let i = 1; i < MAXS; i++) {
  logFact[i] = logFact[i - 1] + Math.log(i);
}

function logC(n, r) {
  return logFact[n] - logFact[r] - logFact[n - r];
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const s = nextInt();
    const n = nextInt();
    const m = nextInt();
    const k = nextInt();

    if (k > n - 1 || k > m - 1) {
      print('0.000000');
      continue;
    }
    const low = Math.max(k, n - 1 - (s - m));
    if (k <= n - 1 - (s - m)) {
      print('1.000000');
      continue;
    }

    const high = Math.min(n - 1, m - 1);
    const denom = logC(s - 1, n - 1);
    let prob = 0;
    for (let i = low; i <= high; i++) {
      prob += Math.exp(logC(m - 1, i) + logC(s - m, n - 1 - i) - denom);
    }
    if (prob > 1) prob = 1;
    if (prob < 0) prob = 0;
    if (prob === 0) print('0.000000');
    else if (prob < 1e-4) print(prob.toExponential(10));
    else print(prob.toFixed(10));
  }
}

solve();
printAll();
