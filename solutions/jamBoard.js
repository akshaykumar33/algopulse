const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;

function nextInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let val = 0;
  while (ptr < len && buf[ptr] > 32) {
    val = val * 10 + (buf[ptr++] - 48);
  }
  return val;
}

function charVal(code) {
  return code >= 97 ? code - 71 : code - 65;
}

function nextPair() {
  const v1 = charVal(buf[ptr++]);
  const v2 = charVal(buf[ptr++]);
  return v1 * 52 + v2;
}

function skipWs() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
}

function solve() {
  const n = nextInt();
  const R = nextInt();
  const C = nextInt();
  const tot = R * C;
  const par = new Int32Array(tot);
  const sz = new Int32Array(tot);
  const volt = new Int32Array(tot);
  for (let i = 0; i < tot; i++) {
    par[i] = i;
    sz[i] = 1;
  }
  const find = (x) => {
    let r = x;
    while (par[r] !== r) r = par[r];
    while (par[x] !== r) {
      const nx = par[x];
      par[x] = r;
      x = nx;
    }
    return r;
  };
  const unite = (a, b) => {
    a = find(a);
    b = find(b);
    if (a === b) return;
    if (sz[a] < sz[b]) {
      const tmp = a;
      a = b;
      b = tmp;
    }
    par[b] = a;
    sz[a] += sz[b];
    volt[a] += volt[b];
  };
  const out = [];
  for (let i = 0; i < n; i++) {
    skipWs();
    const ch = buf[ptr++];
    if (ch === 87) {
      const x1 = nextPair();
      const y1 = nextPair();
      const x2 = nextPair();
      const y2 = nextPair();
      const id1 = (((y1 - 1) / 5) | 0) * C + (x1 - 1);
      const id2 = (((y2 - 1) / 5) | 0) * C + (x2 - 1);
      unite(id1, id2);
    } else if (ch === 86) {
      const x = nextPair();
      const y = nextPair();
      const id = (((y - 1) / 5) | 0) * C + (x - 1);
      volt[find(id)]++;
    } else if (ch === 82) {
      const x = nextPair();
      const y = nextPair();
      const id = (((y - 1) / 5) | 0) * C + (x - 1);
      const r = find(id);
      if (volt[r] > 0) volt[r]--;
    } else if (ch === 76) {
      const x1 = nextPair();
      const y1 = nextPair();
      const x2 = nextPair();
      const y2 = nextPair();
      const id1 = (((y1 - 1) / 5) | 0) * C + (x1 - 1);
      const id2 = (((y2 - 1) / 5) | 0) * C + (x2 - 1);
      const h1 = volt[find(id1)] > 0 ? 1 : 0;
      const h2 = volt[find(id2)] > 0 ? 1 : 0;
      out.push(h1 !== h2 ? 'ON' : 'OFF');
    }
  }
  console.log(out.join('\n'));
}

solve();
