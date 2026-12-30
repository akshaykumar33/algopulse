const fs = require('fs');
const buf = fs.readFileSync(0);
let ptr = 0;
const len = buf.length;
function nextInt() {
  while (ptr < len && buf[ptr] <= 32) ptr++;
  let val = 0;
  while (ptr < len && buf[ptr] > 32) {
    val = val * 10 + (buf[ptr++] - 48);
  }
  return val;
}

const MOD = 1000000007;
function mul(a, b) {
  const a0 = a & 65535;
  const a1 = a >>> 16;
  return (((a1 * b) % MOD) * 65536 + a0 * b) % MOD;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array((n - 1) * 2);
    const nxt = new Int32Array((n - 1) * 2);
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
    const col = new Uint8Array(n + 1);
    let totB = 0;
    let totR = 0;
    for (let i = 1; i <= n; i++) {
      const c = nextInt();
      col[i] = c;
      if (c === 1) totB++;
      else if (c === 2) totR++;
    }
    const par = new Int32Array(n + 1);
    const order = new Int32Array(n);
    let oidx = 0;
    order[oidx++] = 1;
    par[1] = 0;
    for (let i = 0; i < oidx; i++) {
      const u = order[i];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v !== par[u]) {
          par[v] = u;
          order[oidx++] = v;
        }
      }
    }
    const hasB = new Int32Array(n + 1);
    const hasR = new Int32Array(n + 1);
    const dpAll = new Int32Array(n + 1);
    const f1 = new Int32Array(n + 1);
    let totalValid = 0;
    let totalInvalid = 0;
    for (let i = n - 1; i >= 0; i--) {
      const u = order[i];
      let b = col[u] === 1 ? 1 : 0;
      let r = col[u] === 2 ? 1 : 0;
      let colChildCnt = 0;
      let colChild = -1;
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v === par[u]) continue;
        b += hasB[v];
        r += hasR[v];
        if (hasB[v] > 0 || hasR[v] > 0) {
          colChildCnt++;
          colChild = v;
        }
      }
      hasB[u] = b;
      hasR[u] = r;
      if (col[u] !== 0) continue;
      let ways = 1;
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v === par[u]) continue;
        if (col[v] === 0) {
          ways = mul(ways, (dpAll[v] + 1) % MOD);
        }
      }
      dpAll[u] = ways;
      totalValid += ways;
      if (totalValid >= MOD) totalValid -= MOD;
      if (colChildCnt === 1) {
        let g = 1;
        for (let e = head[u]; e !== -1; e = nxt[e]) {
          const v = to[e];
          if (v === par[u]) continue;
          if (v === colChild) {
            const add = col[v] === 0 ? f1[v] : 0;
            g = mul(g, (1 + add) % MOD);
          } else if (col[v] === 0) {
            g = mul(g, (dpAll[v] + 1) % MOD);
          }
        }
        f1[u] = g;
      }
      const outB = b < totB ? 1 : 0;
      const outR = r < totR ? 1 : 0;
      if (outB && outR) {
        if (b === 0 && r === 0) {
          totalInvalid += ways;
          if (totalInvalid >= MOD) totalInvalid -= MOD;
        }
      } else if (!outB && !outR) {
        totalInvalid += f1[u];
        if (totalInvalid >= MOD) totalInvalid -= MOD;
      }
    }
    print((totalValid - totalInvalid + MOD) % MOD);
  }
}

solve();
printAll();
