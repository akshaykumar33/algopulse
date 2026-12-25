const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(data[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const q = readInt();
    const h = new Int32Array(n + 1);
    const ord = new Int32Array(n);
    for (let i = 1; i <= n; i++) {
      h[i] = readInt();
      ord[i - 1] = i;
    }
    ord.sort((a, b) => h[a] - h[b]);

    const vals = [0];
    for (let i = 0; i < n; i++) {
      const v = h[ord[i]];
      if (v !== vals[vals.length - 1]) vals.push(v);
    }
    const m = vals.length;

    const bitSize = n + 2;
    const bit = new Int32Array(bitSize);
    let maxPow = 1;
    while ((maxPow << 1) <= bitSize) maxPow <<= 1;

    const bitAdd = (p) => {
      for (let i = p; i < bitSize; i += i & -i) bit[i]++;
    };
    const bitSum = (p) => {
      let s = 0;
      for (let i = p; i > 0; i -= i & -i) s += bit[i];
      return s;
    };
    const bitKth = (k) => {
      let pos = 0;
      for (let pw = maxPow; pw > 0; pw >>= 1) {
        const nxt = pos + pw;
        if (nxt < bitSize && bit[nxt] < k) {
          pos = nxt;
          k -= bit[nxt];
        }
      }
      return pos + 1;
    };

    const segBirth = new Int32Array(n + 2);
    segBirth[1] = 0;
    const evHead = new Int32Array(n + 1);
    evHead.fill(-1);
    const evNext = [];
    const evL = [];
    const evR = [];

    const addEvent = (len, l, r) => {
      evL.push(l);
      evR.push(r);
      evNext.push(evHead[len]);
      evHead[len] = evL.length - 1;
    };

    let ti = 0;
    let totalSub = 0;
    for (let i = 0; i < n; i++) {
      const p = ord[i];
      const v = h[p];
      while (vals[ti] < v) ti++;
      const s = bitSum(p);
      const prev = s > 0 ? bitKth(s) : 0;
      const nxt = s < totalSub ? bitKth(s + 1) : n + 1;
      const l = prev + 1;
      const r = nxt - 1;
      const b = segBirth[l];
      if (ti > b) addEvent(r - l + 1, b, ti - 1);
      bitAdd(p);
      totalSub++;
      if (l <= p - 1) segBirth[l] = ti;
      if (p + 1 <= r) segBirth[p + 1] = ti;
    }

    const qK = new Int32Array(q);
    const qHead = new Int32Array(n + 1);
    qHead.fill(-1);
    const qNext = new Int32Array(q);
    const ans = new Int32Array(q);
    for (let i = 0; i < q; i++) {
      qK[i] = readInt();
      const x = readInt();
      qNext[i] = qHead[x];
      qHead[x] = i;
    }

    let sz = 1;
    while (sz < m) sz <<= 1;
    const segMax = new Int32Array(sz << 1);
    const segLazy = new Int32Array(sz << 1);

    const push = (node) => {
      const lz = segLazy[node];
      if (lz !== 0) {
        const lc = node << 1;
        const rc = lc | 1;
        segMax[lc] += lz;
        segLazy[lc] += lz;
        segMax[rc] += lz;
        segLazy[rc] += lz;
        segLazy[node] = 0;
      }
    };

    const rangeAdd = (ql, qr) => {
      const stNode = [1];
      const stL = [0];
      const stR = [sz - 1];
      const post = [];
      while (stNode.length > 0) {
        const node = stNode.pop();
        const l = stL.pop();
        const r = stR.pop();
        if (ql <= l && r <= qr) {
          segMax[node] += 1;
          segLazy[node] += 1;
          continue;
        }
        push(node);
        const mid = (l + r) >> 1;
        post.push(node);
        if (qr > mid) {
          stNode.push((node << 1) | 1);
          stL.push(mid + 1);
          stR.push(r);
        }
        if (ql <= mid) {
          stNode.push(node << 1);
          stL.push(l);
          stR.push(mid);
        }
      }
      for (let i = post.length - 1; i >= 0; i--) {
        const node = post[i];
        const a = segMax[node << 1];
        const b = segMax[(node << 1) | 1];
        segMax[node] = a > b ? a : b;
      }
    };

    const findFirst = (k) => {
      if (segMax[1] < k) return -1;
      let node = 1;
      let l = 0;
      let r = sz - 1;
      while (l < r) {
        push(node);
        const mid = (l + r) >> 1;
        if (segMax[node << 1] >= k) {
          node = node << 1;
          r = mid;
        } else {
          node = (node << 1) | 1;
          l = mid + 1;
        }
      }
      return l < m ? vals[l] : -1;
    };

    for (let x = n; x >= 1; x--) {
      for (let e = evHead[x]; e !== -1; e = evNext[e]) {
        rangeAdd(evL[e], evR[e]);
      }
      for (let qi = qHead[x]; qi !== -1; qi = qNext[qi]) {
        ans[qi] = findFirst(qK[qi]);
      }
    }

    for (let i = 0; i < q; i++) print(ans[i]);
  }
}

solve();
printAll();
