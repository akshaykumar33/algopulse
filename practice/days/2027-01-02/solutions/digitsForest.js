const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

const lcmTable = new Int32Array(64);
for (let m = 0; m < 64; m++) {
  let l = 1;
  for (let b = 0; b < 6; b++) {
    if (m & (1 << b)) {
      const d = b + 2;
      l = (l * d) / gcd(l, d);
    }
  }
  lcmTable[m] = l;
}

const nextRem = new Int32Array(420 * 8);
for (let r = 0; r < 420; r++) {
  for (let d = 1; d <= 7; d++) {
    nextRem[r * 8 + d] = (r * 10 + d) % 420;
  }
}

const STATES_PER_NODE = 64 * 420;
const INF = 32767;

function solve() {
  const out = [];
  const dist = new Int16Array(100 * STATES_PER_NODE);
  const buckets = new Array(8);
  for (let i = 0; i < 8; i++) buckets[i] = [];

  while (true) {
    const n = nextInt();
    if (n === 0) break;

    const digits = new Uint8Array(n);
    for (let i = 0; i < n; i++) digits[i] = nextInt();

    const adj = new Array(n);
    for (let i = 0; i < n; i++) adj[i] = [];
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (nextInt() === 1) adj[i].push(j);
      }
    }

    const totalStates = n * STATES_PER_NODE;
    dist.fill(INF, 0, totalStates);
    for (let i = 0; i < 8; i++) buckets[i].length = 0;

    const d0 = digits[0];
    const m0 = d0 === 1 ? 0 : 1 << (d0 - 2);
    const r0 = d0 % 420;
    const s0 = m0 * 420 + r0;
    dist[s0] = d0;
    buckets[d0 & 7].push(s0);

    let curDist = d0;
    let remaining = 1;
    let answer = -1;
    const targetNode = n - 1;

    while (remaining > 0) {
      const bIdx = curDist & 7;
      const b = buckets[bIdx];
      let head = 0;
      while (head < b.length) {
        const st = b[head++];
        remaining--;
        if (dist[st] !== curDist) continue;
        const u = (st / STATES_PER_NODE) | 0;
        const mr = st - u * STATES_PER_NODE;
        const mask = (mr / 420) | 0;
        const rem = mr - mask * 420;

        if (u === targetNode && rem % lcmTable[mask] === 0) {
          answer = curDist;
          remaining = 0;
          break;
        }

        const nbrs = adj[u];
        const remBase = rem * 8;
        for (let i = 0; i < nbrs.length; i++) {
          const v = nbrs[i];
          const dv = digits[v];
          const nm = dv === 1 ? mask : mask | (1 << (dv - 2));
          const nr = nextRem[remBase + dv];
          const nst = v * STATES_PER_NODE + nm * 420 + nr;
          const nd = curDist + dv;
          if (nd < dist[nst]) {
            dist[nst] = nd;
            buckets[nd & 7].push(nst);
            remaining++;
          }
        }
      }
      b.length = 0;
      if (answer !== -1) break;
      curDist++;
    }

    out.push(answer);
  }
  console.log(out.join('\n'));
}

solve();
