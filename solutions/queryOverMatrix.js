const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function readInt() {
  return parseInt(tokens[ptr++], 10);
}

const output = [];

function solve() {
  if (ptr >= tokens.length) return;
  const n = readInt();
  const l = new Int32Array(n + 1);
  const r = new Int32Array(n + 1);
  const diff = new Int32Array(n + 2);
  let total = 0;
  for (let i = 1; i <= n; i++) {
    const li = readInt();
    const ri = readInt();
    l[i] = li;
    r[i] = ri;
    total += ri - li + 1;
    diff[li]++;
    diff[ri + 1]--;
  }
  const col = new Int32Array(n + 1);
  let cur = 0;
  for (let j = 1; j <= n; j++) {
    cur += diff[j];
    col[j] = cur;
  }
  const q = readInt();
  for (let i = 0; i < q; i++) {
    const x = readInt();
    const y = readInt();
    const rowSum = r[x] - l[x] + 1;
    const inter = y >= l[x] && y <= r[x] ? 1 : 0;
    const rem = total - rowSum - col[y] + inter;
    output.push((rem & 1) ? 'O' : 'E');
  }
}

solve();
console.log(output.join('\n'));
