const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const n = readInt();
  const d = readInt();

  const a = new Int32Array(n);
  const pos = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    const v = readInt();
    a[i] = v;
    pos[v] = i;
  }

  const b = new Int32Array(n);
  const invB = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    const v = readInt();
    b[i] = v;
    invB[v] = i;
  }

  let desc = 0;
  for (let i = 0; i < n - 1; i++) {
    if (pos[b[i + 1]] < pos[b[i]]) desc++;
  }

  const getAns = () => pos[b[n - 1]] - (n - 1) + n * desc;
  print(getAns());

  const cand = new Int32Array(4);
  for (let day = 1; day < d; day++) {
    const c = readInt();
    const x = readInt() - 1;
    const y = readInt() - 1;

    let i1;
    let i2;
    if (c === 1) {
      i1 = invB[a[x]];
      i2 = invB[a[y]];
    } else {
      i1 = x;
      i2 = y;
    }

    let sz = 0;
    const add = (idx) => {
      if (idx < 0 || idx >= n - 1) return;
      for (let j = 0; j < sz; j++) {
        if (cand[j] === idx) return;
      }
      cand[sz++] = idx;
    };

    add(i1 - 1);
    add(i1);
    add(i2 - 1);
    add(i2);

    for (let j = 0; j < sz; j++) {
      const k = cand[j];
      if (pos[b[k + 1]] < pos[b[k]]) desc--;
    }

    if (c === 1) {
      const vx = a[x];
      const vy = a[y];
      a[x] = vy;
      a[y] = vx;
      pos[vx] = y;
      pos[vy] = x;
    } else {
      const vx = b[x];
      const vy = b[y];
      b[x] = vy;
      b[y] = vx;
      invB[vx] = y;
      invB[vy] = x;
    }

    for (let j = 0; j < sz; j++) {
      const k = cand[j];
      if (pos[b[k + 1]] < pos[b[k]]) desc++;
    }

    print(getAns());
  }
}

solve();
printAll();
