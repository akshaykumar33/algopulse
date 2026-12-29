const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function bestScore(start, n, k, p, a) {
  let cur = start;
  let pref = 0n;
  let best = 0n;
  const steps = k < n ? k : n;
  for (let i = 0; i < steps; i++) {
    const val = BigInt(a[cur]);
    const score = pref + BigInt(k - i) * val;
    if (score > best) best = score;
    pref += val;
    cur = p[cur];
    if (cur === start) break;
  }
  return best;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [n, k, pb, ps] = readIntArray();
    const p = readIntArray();
    const a = readIntArray();
    const p1 = new Int32Array(n + 1);
    const a1 = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      p1[i + 1] = p[i];
      a1[i + 1] = a[i];
    }
    const sb = bestScore(pb, n, k, p1, a1);
    const ss = bestScore(ps, n, k, p1, a1);
    if (sb > ss) print('Bodya');
    else if (ss > sb) print('Sasha');
    else print('Draw');
  }
}

solve();
printAll();
