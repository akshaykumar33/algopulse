'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!data[0]) return;
  const n = readInt();
  const m = readInt();

  const val = new Int32Array(n + 1);
  const prio = new Int32Array(n + 1);
  const sz = new Int32Array(n + 1);
  const lc = new Int32Array(n + 1);
  const rc = new Int32Array(n + 1);
  const rev = new Uint8Array(n + 1);

  let seed = 123456789;
  const nextRand = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return seed;
  };

  const push = (t) => {
    if (t && rev[t]) {
      const tmp = lc[t];
      lc[t] = rc[t];
      rc[t] = tmp;
      if (lc[t]) rev[lc[t]] ^= 1;
      if (rc[t]) rev[rc[t]] ^= 1;
      rev[t] = 0;
    }
  };

  const pull = (t) => {
    if (t) sz[t] = 1 + sz[lc[t]] + sz[rc[t]];
  };

  const st = new Int32Array(256);
  const dir = new Int8Array(256);

  const merge = (a, b) => {
    if (!a) return b;
    if (!b) return a;
    let sp = 0;
    let res = 0;
    while (a && b) {
      if (prio[a] > prio[b]) {
        push(a);
        st[sp] = a;
        dir[sp] = 1;
        sp++;
        a = rc[a];
      } else {
        push(b);
        st[sp] = b;
        dir[sp] = 0;
        sp++;
        b = lc[b];
      }
    }
    res = a ? a : b;
    while (sp > 0) {
      sp--;
      const node = st[sp];
      if (dir[sp]) rc[node] = res;
      else lc[node] = res;
      pull(node);
      res = node;
    }
    return res;
  };

  let splitL = 0;
  let splitR = 0;
  const split = (t, k) => {
    if (!t) {
      splitL = 0;
      splitR = 0;
      return;
    }
    let sp = 0;
    let cur = t;
    while (cur) {
      push(cur);
      const lsz = sz[lc[cur]];
      if (k <= lsz) {
        st[sp] = cur;
        dir[sp] = 0;
        sp++;
        cur = lc[cur];
      } else {
        st[sp] = cur;
        dir[sp] = 1;
        sp++;
        k -= lsz + 1;
        cur = rc[cur];
      }
    }
    let l = 0;
    let r = 0;
    while (sp > 0) {
      sp--;
      const node = st[sp];
      if (dir[sp]) {
        rc[node] = l;
        pull(node);
        l = node;
      } else {
        lc[node] = r;
        pull(node);
        r = node;
      }
    }
    splitL = l;
    splitR = r;
  };

  let root = 0;
  for (let i = 1; i <= n; i++) {
    val[i] = i;
    prio[i] = nextRand();
    sz[i] = 1;
    root = merge(root, i);
  }

  for (let i = 0; i < m; i++) {
    const a = readInt();
    const b = readInt();
    const c = readInt();

    split(root, a);
    const tA = splitL;
    const rem1 = splitR;

    split(rem1, b);
    const tB = splitL;
    const bot = splitR;

    let tmp = merge(tA, bot);

    split(tmp, c);
    const tC = splitL;
    const rem2 = splitR;

    if (tB) rev[tB] ^= 1;

    root = merge(merge(tC, tB), rem2);
  }

  const out = new Array(n);
  let oi = 0;
  const trav = new Int32Array(n + 16);
  let tp = 0;
  let cur = root;
  while (cur || tp > 0) {
    while (cur) {
      push(cur);
      trav[tp++] = cur;
      cur = lc[cur];
    }
    cur = trav[--tp];
    out[oi++] = val[cur];
    cur = rc[cur];
  }

  print(out.join(' '));
}

solve();
printAll();
