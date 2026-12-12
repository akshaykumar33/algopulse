const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353;
const MAXN = 300005;

function mul(a, b) {
  return (((a >>> 15) * b % MOD) * 32768 + (a & 32767) * b) % MOD;
}

function solve() {
  const pow2 = new Int32Array(MAXN);
  pow2[0] = 1;
  for (let i = 1; i < MAXN; i++) {
    pow2[i] = (pow2[i - 1] * 2) % MOD;
  }

  const head = new Int32Array(MAXN);
  head.fill(-1);
  const to = new Int32Array(MAXN * 2);
  const next = new Int32Array(MAXN * 2);
  const color = new Int32Array(MAXN);
  const q = new Int32Array(MAXN);

  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const m = readInt();
    let edgeIdx = 0;
    for (let i = 0; i < m; i++) {
      const u = readInt();
      const v = readInt();
      to[edgeIdx] = v;
      next[edgeIdx] = head[u];
      head[u] = edgeIdx++;
      to[edgeIdx] = u;
      next[edgeIdx] = head[v];
      head[v] = edgeIdx++;
    }

    color.fill(-1, 1, n + 1);
    let ans = 1;
    let ok = true;

    for (let i = 1; i <= n && ok; i++) {
      if (color[i] !== -1) continue;
      let qh = 0;
      let qt = 0;
      q[qt++] = i;
      color[i] = 0;
      let c0 = 1;
      let c1 = 0;
      while (qh < qt && ok) {
        const u = q[qh++];
        const nu = color[u] ^ 1;
        for (let e = head[u]; e !== -1; e = next[e]) {
          const v = to[e];
          if (color[v] === -1) {
            color[v] = nu;
            if (nu === 0) c0++;
            else c1++;
            q[qt++] = v;
          } else if (color[v] !== nu) {
            ok = false;
            break;
          }
        }
      }
      if (ok) {
        const ways = (pow2[c0] + pow2[c1]) % MOD;
        ans = mul(ans, ways);
      }
    }

    head.fill(-1, 1, n + 1);
    print(ok ? ans : 0);
  }
}

solve();
printAll();
