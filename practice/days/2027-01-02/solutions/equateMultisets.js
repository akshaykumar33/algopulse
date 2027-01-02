const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let pos = 0;
const nextInt = () => Number(data[pos++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

class MaxHeap {
  constructor(arr) {
    this.a = arr;
    this.n = arr.length;
    for (let i = (this.n >> 1) - 1; i >= 0; i--) this.down(i);
  }
  top() {
    return this.a[0];
  }
  pop() {
    const a = this.a;
    const res = a[0];
    this.n--;
    if (this.n > 0) {
      a[0] = a[this.n];
      this.down(0);
    }
    return res;
  }
  push(val) {
    const a = this.a;
    let i = this.n++;
    a[i] = val;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p] >= a[i]) break;
      const tmp = a[p];
      a[p] = a[i];
      a[i] = tmp;
      i = p;
    }
  }
  down(i) {
    const a = this.a;
    const n = this.n;
    while (true) {
      let best = i;
      const l = (i << 1) + 1;
      const r = l + 1;
      if (l < n && a[l] > a[best]) best = l;
      if (r < n && a[r] > a[best]) best = r;
      if (best === i) break;
      const tmp = a[i];
      a[i] = a[best];
      a[best] = tmp;
      i = best;
    }
  }
}

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      let x = nextInt();
      while ((x & 1) === 0) x >>>= 1;
      a[i] = x;
    }
    for (let i = 0; i < n; i++) {
      let x = nextInt();
      while ((x & 1) === 0) x >>>= 1;
      b[i] = x;
    }
    const ha = new MaxHeap(a);
    const hb = new MaxHeap(b);
    let ok = true;
    while (ha.n > 0) {
      const va = ha.top();
      const vb = hb.top();
      if (va === vb) {
        ha.pop();
        hb.pop();
      } else if (vb > va) {
        hb.pop();
        const nv = vb >>> 1;
        if (nv === 0) {
          ok = false;
          break;
        }
        hb.push(nv);
      } else {
        ok = false;
        break;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
