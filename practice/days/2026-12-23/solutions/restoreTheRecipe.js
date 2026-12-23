'use strict';

const fs = require('fs');

const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let neg = false;
  if (pos < len && buf[pos] === 45) {
    neg = true;
    pos++;
  }
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return neg ? -num : num;
}

function solve() {
  const n = nextInt();
  const m = nextInt();
  const parent = new Int32Array(n + 1);
  const diff = new Float64Array(n + 1);
  const stack = new Int32Array(n + 2);
  for (let i = 0; i <= n; i++) parent[i] = i;

  function find(x) {
    let top = 0;
    let cur = x;
    while (parent[cur] !== cur) {
      stack[top++] = cur;
      cur = parent[cur];
    }
    const root = cur;
    for (let i = top - 1; i >= 0; i--) {
      const node = stack[i];
      diff[node] += diff[parent[node]];
      parent[node] = root;
    }
    return root;
  }

  for (let i = 0; i < m; i++) {
    const x = nextInt() - 1;
    const y = nextInt();
    const z = nextInt();
    const rx = find(x);
    const ry = find(y);
    if (rx === ry) {
      if (diff[y] - diff[x] !== z) {
        process.stdout.write('-1\n');
        return;
      }
    } else {
      parent[ry] = rx;
      diff[ry] = z + diff[x] - diff[y];
    }
  }

  const p = new Float64Array(n + 1);
  for (let i = 0; i <= n; i++) {
    find(i);
    p[i] = diff[i];
  }

  const out = new Array(n);
  for (let i = 1; i <= n; i++) {
    out[i - 1] = p[i] - p[i - 1];
  }
  process.stdout.write(out.join(' ') + '\n');
}

solve();
