const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readInt = () => parseInt(tokens[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => {
  if (output.length > 0) console.log(output.join('\n'));
};

function buildCounts(len) {
  const cnt = new Int32Array(len + 2);
  let run = 0;
  for (let i = 0; i < len; i++) {
    if (readInt() === 1) {
      run++;
      cnt[run]++;
    } else {
      run = 0;
    }
  }
  for (let i = len; i >= 1; i--) {
    cnt[i] += cnt[i + 1];
  }
  return cnt;
}

function solve() {
  if (tokens.length === 0) return;
  const n = readInt();
  const m = readInt();
  const k = readInt();
  const cntA = buildCounts(n);
  const cntB = buildCounts(m);
  let ans = 0;
  for (let d = 1; d * d <= k; d++) {
    if (k % d === 0) {
      const d2 = k / d;
      if (d <= n && d2 <= m) ans += cntA[d] * cntB[d2];
      if (d !== d2 && d2 <= n && d <= m) ans += cntA[d2] * cntB[d];
    }
  }
  print(ans);
}

solve();
printAll();
