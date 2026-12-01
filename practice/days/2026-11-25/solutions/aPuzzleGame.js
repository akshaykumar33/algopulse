const fs = require('fs');

const fact = [1, 1, 2, 6, 24, 120, 720, 5040, 40320];
function rank(arr) {
  let r = 0, used = 0;
  for (let i = 0; i < 9; i++) {
    const v = arr[i] - 1;
    let smaller = 0;
    for (let d = 0; d < v; d++) if (!(used & (1 << d))) smaller++;
    r += smaller * fact[8 - i];
    used |= (1 << v);
  }
  return r;
}

const dist = new Int8Array(362880).fill(-1);
const isPrime = new Uint8Array(19);
for (const p of [2, 3, 5, 7, 11, 13, 17]) isPrime[p] = 1;
const adj = [
  [0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8],
  [0, 3], [3, 6], [1, 4], [4, 7], [2, 5], [5, 8]
];
{
  const q = new Int32Array(362880);
  let head = 0, tail = 0;
  dist[0] = 0;
  q[tail++] = 0;
  const cur = new Uint8Array(9);
  const nxt = new Uint8Array(9);
  while (head < tail) {
    const u = q[head++];
    const d = dist[u] + 1;
    let rem = u, used = 0;
    for (let i = 0; i < 9; i++) {
      let c = Math.floor(rem / fact[8 - i]);
      rem %= fact[8 - i];
      let v = 0;
      while (true) {
        if (!(used & (1 << v))) {
          if (c === 0) break;
          c--;
        }
        v++;
      }
      cur[i] = v + 1;
      used |= (1 << v);
    }
    for (let e = 0; e < 12; e++) {
      const a = adj[e][0], b = adj[e][1];
      if (!isPrime[cur[a] + cur[b]]) continue;
      for (let i = 0; i < 9; i++) nxt[i] = cur[i];
      const tmp = nxt[a]; nxt[a] = nxt[b]; nxt[b] = tmp;
      const v = rank(nxt);
      if (dist[v] === -1) {
        dist[v] = d;
        q[tail++] = v;
      }
    }
  }
}

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  let ptr = 0;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  const arr = new Uint8Array(9);
  for (let tc = 0; tc < T; tc++) {
    for (let i = 0; i < 9; i++) arr[i] = parseInt(tokens[ptr++], 10);
    out.push(dist[rank(arr)]);
  }
  console.log(out.join('\n'));
}

solve();
