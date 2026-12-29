const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let k = readInt();
    const freq = new Map();
    for (let i = 0; i < n; i++) {
      const x = readInt();
      freq.set(x, (freq.get(x) || 0) + 1);
    }

    const bucket = new Int32Array(n + 1);
    let maxF = 0;
    for (const c of freq.values()) {
      bucket[c]++;
      if (c > maxF) maxF = c;
    }

    let f = maxF;
    while (k > 0 && f > 1) {
      const cnt = bucket[f];
      if (cnt > 0) {
        const take = k < cnt ? k : cnt;
        bucket[f] -= take;
        bucket[f - 1] += take;
        k -= take;
      }
      if (bucket[f] === 0) f--;
    }

    let same = 0;
    for (let i = 2; i <= maxF; i++) {
      const cnt = bucket[i];
      if (cnt > 0) same += cnt * ((i * (i - 1)) / 2);
    }

    const total = (n * (n - 1)) / 2;
    print(total - same);
  }
}

solve();
printAll();
