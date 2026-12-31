const fs = require('fs');

const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(input[idx++], 10);

const MOD = 1000000007;
const MAXN = 100000;

function mul(a, b) {
  const ah = a >>> 15;
  const al = a & 32767;
  return ((((ah * b) % MOD) * 32768) + al * b) % MOD;
}

const fact = new Int32Array(MAXN + 1);
fact[0] = 1;
for (let i = 1; i <= MAXN; i++) fact[i] = mul(fact[i - 1], i);

const T = nextInt();
const out = [];

for (let t = 0; t < T; t++) {
  const n = nextInt();
  const m = nextInt();
  const edgeSet = new Set();
  const edges = [];
  for (let i = 0; i < m; i++) {
    let u = nextInt();
    let v = nextInt();
    if (u === v) continue;
    if (u > v) {
      const tmp = u;
      u = v;
      v = tmp;
    }
    const key = u * 100001 + v;
    if (!edgeSet.has(key)) {
      edgeSet.add(key);
      edges.push([u, v]);
    }
  }
  const eCnt = edges.length;
  const totalMasks = 1 << eCnt;
  let ans = 0;

  for (let mask = 0; mask < totalMasks; mask++) {
    const deg = new Map();
    const par = new Map();
    let used = 0;
    let ok = true;

    function find(x) {
      let r = x;
      while (par.get(r) !== r) r = par.get(r);
      let c = x;
      while (c !== r) {
        const p = par.get(c);
        par.set(c, r);
        c = p;
      }
      return r;
    }

    for (let i = 0; i < eCnt; i++) {
      if (!(mask & (1 << i))) continue;
      used++;
      const u = edges[i][0];
      const v = edges[i][1];
      const du = (deg.get(u) || 0) + 1;
      const dv = (deg.get(v) || 0) + 1;
      if (du > 2 || dv > 2) {
        ok = false;
        break;
      }
      deg.set(u, du);
      deg.set(v, dv);
      if (!par.has(u)) par.set(u, u);
      if (!par.has(v)) par.set(v, v);
      const ru = find(u);
      const rv = find(v);
      if (ru === rv) {
        ok = false;
        break;
      }
      par.set(ru, rv);
    }

    if (!ok) continue;

    let pathComps = 0;
    for (const [node, d] of deg.entries()) {
      if (d === 1) pathComps++;
    }
    pathComps >>= 1;

    let ways = fact[n - used];
    for (let i = 0; i < pathComps; i++) {
      ways <<= 1;
      if (ways >= MOD) ways -= MOD;
    }

    if (used & 1) {
      ans -= ways;
      if (ans < 0) ans += MOD;
    } else {
      ans += ways;
      if (ans >= MOD) ans -= MOD;
    }
  }

  out.push(ans);
}

console.log(out.join('\n'));
