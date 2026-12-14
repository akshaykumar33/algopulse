const fs = require('fs');
const s = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = s.length;

function readInt() {
  while (ptr < len && s.charCodeAt(ptr) <= 32) ptr++;
  let res = 0;
  while (ptr < len) {
    const c = s.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return res;
}

const output = [];

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const q = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    a.sort();
    const diff = new Int32Array(n + 2);
    for (let i = 0; i < q; i++) {
      const l = readInt();
      const r = readInt();
      diff[l]++;
      diff[r + 1]--;
    }
    const cnt = new Int32Array(n);
    const freq = new Int32Array(q + 1);
    let cur = 0;
    for (let i = 0; i < n; i++) {
      cur += diff[i + 1];
      cnt[i] = cur;
      freq[cur]++;
    }
    const head = new Int32Array(q + 1);
    let offset = 0;
    for (let c = 0; c <= q; c++) {
      head[c] = offset;
      offset += freq[c];
    }
    const order = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      order[head[cnt[i]]++] = i;
    }
    const res = new Int32Array(n);
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const pos = order[i];
      res[pos] = a[i];
      sum += cnt[pos] * a[i];
    }
    output.push(String(sum));
    output.push(res.join(' '));
  }
}

solve();
console.log(output.join('\n'));
