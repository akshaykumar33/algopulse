const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const MOD = 998244353n;

function modPow(base, exp) {
  let res = 1n;
  base %= MOD;
  while (exp > 0n) {
    if (exp & 1n) res = (res * base) % MOD;
    base = (base * base) % MOD;
    exp >>= 1n;
  }
  return res;
}

const out = [];
const T = Number(input[ptr++]);

for (let t = 0; t < T; t++) {
  const n = Number(input[ptr++]);
  const a = new Int32Array(n + 1);
  const deg = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    const v = Number(input[ptr++]);
    a[i] = v;
    deg[v]++;
  }

  const order = new Int32Array(n);
  let tail = 0;
  for (let i = 1; i <= n; i++) {
    if (deg[i] === 0) order[tail++] = i;
  }
  for (let head = 0; head < tail; head++) {
    const u = order[head];
    const v = a[u];
    deg[v]--;
    if (deg[v] === 0) order[tail++] = v;
  }

  const cycLen = new Int32Array(n + 1);
  const dist = new Int32Array(n + 1);
  let ans = 1n;

  for (let i = 1; i <= n; i++) {
    if (deg[i] > 0 && cycLen[i] === 0) {
      let cur = i;
      let len = 0;
      do {
        len++;
        cur = a[cur];
      } while (cur !== i);
      cur = i;
      do {
        cycLen[cur] = len;
        cur = a[cur];
      } while (cur !== i);
      if (len > 1) {
        ans = (ans * modPow(BigInt(len + 1), BigInt(len - 1))) % MOD;
      }
    }
  }

  for (let i = tail - 1; i >= 0; i--) {
    const u = order[i];
    const v = a[u];
    cycLen[u] = cycLen[v];
    dist[u] = dist[v] + 1;
    ans = (ans * BigInt(dist[u] + cycLen[u] - 1)) % MOD;
  }

  out.push(ans.toString());
}

console.log(out.join('\n'));
