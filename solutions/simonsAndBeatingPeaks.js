const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();

    const lc = new Int32Array(n);
    const rc = new Int32Array(n);
    lc.fill(-1);
    rc.fill(-1);

    const st = new Int32Array(n);
    let sp = 0;
    for (let i = 0; i < n; i++) {
      let last = -1;
      while (sp > 0 && a[st[sp - 1]] < a[i]) {
        last = st[--sp];
      }
      if (last !== -1) lc[i] = last;
      if (sp > 0) rc[st[sp - 1]] = i;
      st[sp++] = i;
    }

    const root = st[0];
    const qNode = new Int32Array(n);
    const qDepth = new Int32Array(n);
    let head = 0;
    let tail = 0;
    qNode[tail] = root;
    qDepth[tail] = 1;
    tail++;

    let maxD = 1;
    while (head < tail) {
      const u = qNode[head];
      const d = qDepth[head];
      head++;
      if (d > maxD) maxD = d;
      if (lc[u] !== -1) {
        qNode[tail] = lc[u];
        qDepth[tail] = d + 1;
        tail++;
      }
      if (rc[u] !== -1) {
        qNode[tail] = rc[u];
        qDepth[tail] = d + 1;
        tail++;
      }
    }

    print(n - maxD);
  }
}

solve();
printAll();
