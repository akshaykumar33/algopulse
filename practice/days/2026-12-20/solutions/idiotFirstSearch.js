const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(data[ptr++], 10);

const MOD = 1000000007;
const out = [];

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const lc = new Int32Array(n + 1);
    const rc = new Int32Array(n + 1);
    const par = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      const l = nextInt();
      const r = nextInt();
      lc[i] = l;
      rc[i] = r;
      if (l !== 0) par[l] = i;
      if (r !== 0) par[r] = i;
    }

    const order = new Int32Array(n);
    let head = 0;
    let tail = 0;
    order[tail++] = 1;
    while (head < tail) {
      const v = order[head++];
      const l = lc[v];
      if (l !== 0) {
        order[tail++] = l;
        order[tail++] = rc[v];
      }
    }

    const sub = new Int32Array(n + 1);
    for (let i = n - 1; i >= 0; i--) {
      const v = order[i];
      if (lc[v] === 0) {
        sub[v] = 1;
      } else {
        sub[v] = (sub[lc[v]] + sub[rc[v]] + 3) % MOD;
      }
    }

    const tau = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
      const v = order[i];
      tau[v] = (sub[v] + tau[par[v]]) % MOD;
    }

    const res = new Array(n);
    for (let i = 1; i <= n; i++) res[i - 1] = tau[i];
    out.push(res.join(' '));
  }
}

solve();
console.log(out.join('\n'));
