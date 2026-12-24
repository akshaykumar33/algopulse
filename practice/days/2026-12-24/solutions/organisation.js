const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function nextInt() {
  return parseInt(data[ptr++], 10);
}

class Heap {
  constructor(isMax) {
    this.isMax = isMax;
    this.vals = [];
    this.ids = [];
  }
  push(val, id) {
    const vals = this.vals;
    const ids = this.ids;
    let i = vals.length;
    vals.push(val);
    ids.push(id);
    while (i > 0) {
      const p = (i - 1) >> 1;
      const swap = this.isMax ? vals[i] > vals[p] : vals[i] < vals[p];
      if (!swap) break;
      const tv = vals[i]; vals[i] = vals[p]; vals[p] = tv;
      const ti = ids[i]; ids[i] = ids[p]; ids[p] = ti;
      i = p;
    }
  }
  pop(cnt) {
    const vals = this.vals;
    const ids = this.ids;
    while (vals.length > 0) {
      const topV = vals[0];
      const topI = ids[0];
      const lastV = vals.pop();
      const lastI = ids.pop();
      if (vals.length > 0) {
        vals[0] = lastV;
        ids[0] = lastI;
        let i = 0;
        const n = vals.length;
        while (true) {
          let best = i;
          const l = (i << 1) + 1;
          const r = l + 1;
          if (l < n && (this.isMax ? vals[l] > vals[best] : vals[l] < vals[best])) best = l;
          if (r < n && (this.isMax ? vals[r] > vals[best] : vals[r] < vals[best])) best = r;
          if (best === i) break;
          const tv = vals[i]; vals[i] = vals[best]; vals[best] = tv;
          const ti = ids[i]; ids[i] = ids[best]; ids[best] = ti;
          i = best;
        }
      }
      if (cnt[topI] === topV && topV > 0) return topI;
    }
    return -1;
  }
}

const out = [];

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const k = nextInt();
    const cnt = new Int32Array(n + 1);
    const minH = new Heap(false);
    const maxH = new Heap(true);
    for (let i = 0; i <= n; i++) {
      cnt[i] = nextInt();
      if (cnt[i] > 0) {
        minH.push(cnt[i], i);
        maxH.push(cnt[i], i);
      }
    }
    for (let b = 0; b < n; b++) {
      const c1 = minH.pop(cnt);
      if (cnt[c1] >= k) {
        cnt[c1] -= k;
        out.push(c1 + ' ' + k + ' ' + c1 + ' 0');
        if (cnt[c1] > 0) {
          minH.push(cnt[c1], c1);
          maxH.push(cnt[c1], c1);
        }
      } else {
        const m1 = cnt[c1];
        cnt[c1] = 0;
        const m2 = k - m1;
        const c2 = maxH.pop(cnt);
        cnt[c2] -= m2;
        out.push(c1 + ' ' + m1 + ' ' + c2 + ' ' + m2);
        if (cnt[c2] > 0) {
          minH.push(cnt[c2], c2);
          maxH.push(cnt[c2], c2);
        }
      }
    }
  }
}

solve();
console.log(out.join('\n'));
