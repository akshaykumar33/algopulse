const fs = require('fs');
const buf = fs.readFileSync(0);
const bufLen = buf.length;
let pos = 0;

function readInt() {
  while (pos < bufLen && buf[pos] <= 32) pos++;
  let neg = 1;
  if (pos < bufLen && buf[pos] === 45) {
    neg = -1;
    pos++;
  }
  let num = 0;
  while (pos < bufLen && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num * neg;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solveRight(n, x, v, q, qk, qp, qOrd, res) {
  let sz = 1;
  while (sz < n) sz <<= 1;
  const hulls = new Array(sz << 1);
  const ptrs = new Int32Array(sz << 1);

  for (let i = 0; i < n; i++) {
    const arr = new Int32Array(1);
    arr[0] = i;
    hulls[sz + i] = arr;
  }

  function isBad(a, b, c) {
    const dx1 = x[b] - x[a];
    const dv1 = v[a] - v[b];
    const dx2 = x[c] - x[b];
    const dv2 = v[b] - v[c];
    const lhs = dx1 * dv2;
    const rhs = dx2 * dv1;
    if (lhs - rhs > 1e5) return true;
    if (rhs - lhs > 1e5) return false;
    return BigInt(dx1) * BigInt(dv2) >= BigInt(dx2) * BigInt(dv1);
  }

  function mergeHulls(left, right) {
    const ln = left.length;
    const rn = right.length;
    const tmp = new Int32Array(ln + rn);
    let i = 0;
    let j = 0;
    let len = 0;
    while (i < ln || j < rn) {
      let idx;
      if (j === rn || (i < ln && v[left[i]] > v[right[j]])) {
        idx = left[i++];
      } else if (i === ln || v[right[j]] > v[left[i]]) {
        idx = right[j++];
      } else {
        const a = left[i++];
        const b = right[j++];
        idx = x[a] <= x[b] ? a : b;
      }
      if (len > 0 && v[tmp[len - 1]] === v[idx]) {
        if (x[idx] < x[tmp[len - 1]]) {
          tmp[len - 1] = idx;
          while (len >= 3 && isBad(tmp[len - 3], tmp[len - 2], tmp[len - 1])) {
            tmp[len - 2] = tmp[len - 1];
            len--;
          }
        }
        continue;
      }
      while (len >= 2 && isBad(tmp[len - 2], tmp[len - 1], idx)) {
        len--;
      }
      tmp[len++] = idx;
    }
    return tmp.subarray(0, len);
  }

  for (let node = sz - 1; node >= 1; node--) {
    const l = hulls[node << 1];
    const r = hulls[(node << 1) | 1];
    if (!l) {
      hulls[node] = r;
    } else if (!r) {
      hulls[node] = l;
    } else {
      hulls[node] = mergeHulls(l, r);
    }
  }

  function evalLe(a, b, k) {
    const va = x[a] + v[a] * k;
    const vb = x[b] + v[b] * k;
    if (vb - va > 1e5) return true;
    if (va - vb > 1e5) return false;
    return BigInt(x[a]) + BigInt(v[a]) * BigInt(k) <= BigInt(x[b]) + BigInt(v[b]) * BigInt(k);
  }

  function nodeOk(node, pIdx, k) {
    const h = hulls[node];
    if (!h) return false;
    let pt = ptrs[node];
    const hlen = h.length;
    while (pt + 1 < hlen && evalLe(h[pt + 1], h[pt], k)) {
      pt++;
    }
    ptrs[node] = pt;
    return evalLe(h[pt], pIdx, k);
  }

  const stack = new Int32Array(64);
  for (let qi = 0; qi < q; qi++) {
    const id = qOrd[qi];
    const k = qk[id];
    const pIdx = qp[id];

    let l = pIdx + sz;
    let r = n - 1 + sz;
    let rightNodes = 0;
    const leftNodesArr = [];
    while (l <= r) {
      if (l & 1) leftNodesArr.push(l++);
      if (!(r & 1)) stack[rightNodes++] = r--;
      l >>= 1;
      r >>= 1;
    }

    let found = -1;
    for (let i = 0; i < rightNodes; i++) {
      if (nodeOk(stack[i], pIdx, k)) {
        found = stack[i];
        break;
      }
    }
    if (found === -1) {
      for (let i = leftNodesArr.length - 1; i >= 0; i--) {
        if (nodeOk(leftNodesArr[i], pIdx, k)) {
          found = leftNodesArr[i];
          break;
        }
      }
    }

    while (found < sz) {
      const rc = (found << 1) | 1;
      if (nodeOk(rc, pIdx, k)) {
        found = rc;
      } else {
        found = found << 1;
      }
    }
    res[id] = found - sz;
  }
}

function solve() {
  if (bufLen === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const q = readInt();
    const x = new Int32Array(n);
    const v = new Int32Array(n);
    for (let i = 0; i < n; i++) x[i] = readInt();
    for (let i = 0; i < n; i++) v[i] = readInt();

    const qk = new Int32Array(q);
    const qp = new Int32Array(q);
    const qpRev = new Int32Array(q);
    const qOrd = new Int32Array(q);
    for (let i = 0; i < q; i++) {
      qk[i] = readInt();
      const p = readInt() - 1;
      qp[i] = p;
      qpRev[i] = n - 1 - p;
      qOrd[i] = i;
    }

    qOrd.sort((a, b) => qk[a] - qk[b]);

    const rAns = new Int32Array(q);
    solveRight(n, x, v, q, qk, qp, qOrd, rAns);

    const xr = new Int32Array(n);
    const vr = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      xr[i] = -x[n - 1 - i];
      vr[i] = -v[n - 1 - i];
    }
    const lAns = new Int32Array(q);
    solveRight(n, xr, vr, q, qk, qpRev, qOrd, lAns);

    for (let i = 0; i < q; i++) {
      const L = n - 1 - lAns[i];
      const R = rAns[i];
      print(R - L + 1);
    }
  }
}

solve();
printAll();
