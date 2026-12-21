'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const nextInt = () => Number(data[ptr++]);
const nextBigInt = () => BigInt(data[ptr++]);

function gcd(a, b) {
  while (b !== 0n) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

function solve() {
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const head = new Int32Array(n + 1);
    head.fill(-1);
    const to = new Int32Array(2 * (n - 1));
    const nxt = new Int32Array(2 * (n - 1));
    let ec = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = nextInt();
      const v = nextInt();
      to[ec] = v;
      nxt[ec] = head[u];
      head[u] = ec++;
      to[ec] = u;
      nxt[ec] = head[v];
      head[v] = ec++;
    }
    const vArr = new Array(n + 1);
    for (let i = 1; i <= n; i++) vArr[i] = nextBigInt();
    const mArr = new Array(n + 1);
    for (let i = 1; i <= n; i++) mArr[i] = nextBigInt();

    const parent = new Int32Array(n + 1);
    const pathG = new Array(n + 1);
    const isLeaf = new Uint8Array(n + 1);
    const stack = new Int32Array(n);
    let top = 0;
    stack[top++] = 1;
    parent[1] = 0;
    pathG[1] = vArr[1];
    while (top > 0) {
      const u = stack[--top];
      let hasChild = false;
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const w = to[e];
        if (w !== parent[u]) {
          hasChild = true;
          parent[w] = u;
          pathG[w] = gcd(pathG[u], vArr[w]);
          stack[top++] = w;
        }
      }
      if (!hasChild) isLeaf[u] = 1;
    }
    const line = [];
    for (let i = 1; i <= n; i++) {
      if (isLeaf[i] === 1) {
        const g = gcd(pathG[i], mArr[i]);
        line.push((mArr[i] - g).toString());
      }
    }
    out.push(line.join(' '));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
