const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const output = [];
const INF = 1e9;
let same;

function go(l, r) {
  if (same[l] >= r - 1) return 0;
  const len = r - l;
  if (len & 1) return INF;
  const mid = (l + r) >> 1;
  return 1 + Math.min(go(l, mid), go(mid, r));
}

function solve() {
  if (input.length === 0 || input[0] === '') return;
  const T = parseInt(input[ptr++], 10);
  for (let t = 0; t < T; t++) {
    const str = input[ptr++];
    const n = str.length;
    same = new Int32Array(n);
    same[n - 1] = n - 1;
    for (let i = n - 2; i >= 0; i--) {
      same[i] = str.charCodeAt(i) === str.charCodeAt(i + 1) ? same[i + 1] : i;
    }
    const ans = go(0, n);
    output.push(ans >= INF ? -1 : ans);
  }
}

solve();
console.log(output.join('\n'));
