const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function readInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let neg = false;
  if (ptr < len && buf.charCodeAt(ptr) === 45) {
    neg = true;
    ptr++;
  }
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return neg ? -res : res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const nxt = new Int32Array(n);
    const deg = new Int32Array(n);
    const q = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const a = readInt();
      const v = (i + a + 1) % n;
      nxt[i] = v;
      deg[v]++;
    }
    let head = 0;
    let tail = 0;
    for (let i = 0; i < n; i++) {
      if (deg[i] === 0) q[tail++] = i;
    }
    while (head < tail) {
      const u = q[head++];
      const v = nxt[u];
      deg[v]--;
      if (deg[v] === 0) q[tail++] = v;
    }
    print(n - tail);
  }
}

solve();
printAll();
