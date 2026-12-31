'use strict';

const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let v = 0;
  while (pos < len && buf[pos] > 32) {
    v = v * 10 + (buf[pos++] - 48);
  }
  return v;
}

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const n = nextInt();
  const m = nextInt();
  const teeth = new Int32Array(n + 1);
  const parent = new Int32Array(n + 1);
  const sz = new Int32Array(n + 1);
  const parity = new Uint8Array(n + 1);
  const blocked = new Uint8Array(n + 1);

  for (let i = 1; i <= n; i++) {
    teeth[i] = nextInt();
    parent[i] = i;
    sz[i] = 1;
  }

  function find(x) {
    let r = x;
    let p = 0;
    while (parent[r] !== r) {
      p ^= parity[r];
      r = parent[r];
    }
    while (x !== r) {
      const nxt = parent[x];
      const tmp = parity[x];
      parent[x] = r;
      parity[x] = p;
      p ^= tmp;
      x = nxt;
    }
    return r;
  }

  const out = [];

  for (let i = 0; i < m; i++) {
    const t = nextInt();
    if (t === 1) {
      const x = nextInt();
      const c = nextInt();
      teeth[x] = c;
    } else if (t === 2) {
      const x = nextInt();
      const y = nextInt();
      let rx = find(x);
      let px = parity[x];
      let ry = find(y);
      let py = parity[y];
      if (rx === ry) {
        if ((px ^ py) === 0) blocked[rx] = 1;
      } else {
        if (sz[rx] < sz[ry]) {
          const tmpR = rx;
          rx = ry;
          ry = tmpR;
          const tmpP = px;
          px = py;
          py = tmpP;
        }
        parent[ry] = rx;
        parity[ry] = px ^ py ^ 1;
        sz[rx] += sz[ry];
        if (blocked[ry]) blocked[rx] = 1;
      }
    } else {
      const x = nextInt();
      const y = nextInt();
      const v = nextInt();
      const rx = find(x);
      const px = parity[x];
      const ry = find(y);
      const py = parity[y];
      if (rx !== ry || blocked[rx]) {
        out.push('0');
      } else {
        const num = v * teeth[x];
        const den = teeth[y];
        const g = gcd(num, den);
        if ((px ^ py) === 1) {
          out.push('-' + num / g + '/' + den / g);
        } else {
          out.push(num / g + '/' + den / g);
        }
      }
    }
  }

  process.stdout.write(out.join('\n') + '\n');
}

solve();
