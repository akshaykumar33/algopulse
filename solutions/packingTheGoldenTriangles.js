const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

class MinHeap {
  constructor() {
    this.a = [];
  }
  get size() {
    return this.a.length;
  }
  peek() {
    return this.a[0];
  }
  push(val) {
    const a = this.a;
    a.push(val);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p] <= a[i]) break;
      const t = a[p];
      a[p] = a[i];
      a[i] = t;
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      const n = a.length;
      while (true) {
        let s = i;
        const l = (i << 1) + 1;
        const r = l + 1;
        if (l < n && a[l] < a[s]) s = l;
        if (r < n && a[r] < a[s]) s = r;
        if (s === i) break;
        const t = a[i];
        a[i] = a[s];
        a[s] = t;
        i = s;
      }
    }
    return top;
  }
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const boxes = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      boxes[i] = readInt() * 7;
    }
    boxes.sort();

    const m = readInt();
    const bands = new Array(m);
    for (let i = 0; i < m; i++) {
      const r1 = readInt() * 11;
      const r2 = readInt() * 11;
      bands[i] = [r1, r2];
    }
    bands.sort((a, b) => a[0] - b[0]);

    const heap = new MinHeap();
    let j = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const x = boxes[i];
      while (j < m && bands[j][0] <= x) {
        heap.push(bands[j][1]);
        j++;
      }
      while (heap.size > 0 && heap.peek() < x) {
        heap.pop();
      }
      if (heap.size > 0) {
        heap.pop();
        ans++;
      }
    }
    print(ans);
  }
}

solve();
printAll();
