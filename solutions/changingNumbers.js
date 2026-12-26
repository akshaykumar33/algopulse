const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let num = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    pos++;
  }
  return num;
}

const MOD = 1000000007n;
const MAXN = 100000;
const fact = new Array(MAXN + 1);
fact[0] = 1n;
for (let i = 1; i <= MAXN; i++) {
  fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
}

function solve() {
  const T = readInt();
  const out = new Array(T);

  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    for (let i = 0; i < n; i++) b[i] = readInt();

    const parent = new Int32Array(n + 1);
    const sz = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      parent[i] = i;
      sz[i] = 1;
    }

    function find(x) {
      let r = x;
      while (parent[r] !== r) r = parent[r];
      while (parent[x] !== r) {
        const nxt = parent[x];
        parent[x] = r;
        x = nxt;
      }
      return r;
    }

    for (let i = 0; i < n; i++) {
      const ra = find(a[i]);
      const rb = find(b[i]);
      if (ra !== rb) {
        if (sz[ra] < sz[rb]) {
          parent[ra] = rb;
          sz[rb] += sz[ra];
        } else {
          parent[rb] = ra;
          sz[ra] += sz[rb];
        }
      }
    }

    let ops = 0;
    let ways = 1n;
    for (let i = 1; i <= n; i++) {
      if (parent[i] === i && sz[i] > 1) {
        ops += sz[i] - 1;
        ways = (ways * fact[sz[i]]) % MOD;
      }
    }

    if (k === 1) {
      out[t] = String(ops);
    } else {
      ways = (ways * fact[ops]) % MOD;
      out[t] = ops + ' ' + ways.toString();
    }
  }

  console.log(out.join('\n'));
}

solve();
