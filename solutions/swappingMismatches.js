const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const MAXN = 200005;
const lc = new Int32Array(MAXN);
const rc = new Int32Array(MAXN);
const sz = new Int32Array(MAXN);
const prio = new Int32Array(MAXN);
const val = new Int32Array(MAXN);
const minV = new Int32Array(MAXN);
let nodeCnt = 0;
let seed = 123456789;

function randInt() {
  seed ^= seed << 13;
  seed ^= seed >>> 17;
  seed ^= seed << 5;
  return seed;
}

function newNode(v) {
  const id = ++nodeCnt;
  lc[id] = 0;
  rc[id] = 0;
  sz[id] = 1;
  prio[id] = randInt();
  val[id] = v;
  minV[id] = v;
  return id;
}

function pull(t) {
  const l = lc[t];
  const r = rc[t];
  sz[t] = 1 + sz[l] + sz[r];
  let m = val[t];
  if (l !== 0 && minV[l] < m) m = minV[l];
  if (r !== 0 && minV[r] < m) m = minV[r];
  minV[t] = m;
}

function split(t, k, res) {
  if (t === 0) {
    res[0] = 0;
    res[1] = 0;
    return;
  }
  const lsz = sz[lc[t]];
  if (lsz < k) {
    split(rc[t], k - lsz - 1, res);
    rc[t] = res[0];
    pull(t);
    res[0] = t;
  } else {
    split(lc[t], k, res);
    lc[t] = res[1];
    pull(t);
    res[1] = t;
  }
}

function merge(a, b) {
  if (a === 0) return b;
  if (b === 0) return a;
  if (prio[a] > prio[b]) {
    rc[a] = merge(rc[a], b);
    pull(a);
    return a;
  } else {
    lc[b] = merge(a, lc[b]);
    pull(b);
    return b;
  }
}

function findInsertPos(t, limit) {
  let pos = 0;
  let cur = t;
  while (cur !== 0) {
    const r = rc[cur];
    if (r !== 0 && minV[r] <= limit) {
      pos += sz[lc[cur]] + 1;
      cur = r;
    } else if (val[cur] <= limit) {
      return pos + sz[lc[cur]] + 1;
    } else {
      cur = lc[cur];
    }
  }
  return 0;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = parseInt(data[ptr++], 10);
  const out = [];
  const res = [0, 0];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(data[ptr++], 10);
    nodeCnt = 0;
    let root = 0;
    for (let i = 0; i < n; i++) {
      const v = parseInt(data[ptr++], 10);
      const pos = findInsertPos(root, v + 1);
      split(root, pos, res);
      root = merge(merge(res[0], newNode(v)), res[1]);
    }
    const ans = new Array(n);
    const stk = new Int32Array(n + 5);
    let top = 0;
    let cur = root;
    let idx = 0;
    while (cur !== 0 || top > 0) {
      while (cur !== 0) {
        stk[top++] = cur;
        cur = lc[cur];
      }
      cur = stk[--top];
      ans[idx++] = val[cur];
      cur = rc[cur];
    }
    out.push(ans.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
