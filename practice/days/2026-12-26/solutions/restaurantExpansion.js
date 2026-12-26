const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

function solve() {
  const N = nextInt();
  const C = nextInt();
  const D = nextInt();
  const S = new Int32Array(N + 1);
  for (let i = 1; i <= N; i++) S[i] = nextInt();
  const adj = Array.from({ length: N + 1 }, () => []);
  for (let i = 0; i < N - 1; i++) {
    const u = nextInt();
    const v = nextInt();
    adj[u].push(v);
    adj[v].push(u);
  }
  const NEG = -1000000000;
  const maxC = Math.min(C, D, N);
  const children = Array.from({ length: N + 1 }, () => []);
  const parent = new Int32Array(N + 1);
  const order = [1];
  parent[1] = -1;
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    for (const v of adj[u]) {
      if (v === parent[u]) continue;
      parent[v] = u;
      children[u].push(v);
      order.push(v);
    }
  }
  const stride = D + 1;
  const dp = new Array(N + 1);
  const choiceHistory = new Array(N + 1);
  const sz = new Int32Array(N + 1);

  for (let oi = order.length - 1; oi >= 0; oi--) {
    const u = order[oi];
    sz[u] = 1;
    let curMaxC = 1;
    let curMaxE = 0;
    const capC = Math.min(maxC, N);
    let cur = new Int32Array((capC + 1) * stride);
    cur.fill(NEG);
    cur[0] = 0;
    if (1 <= maxC && 1 <= D) cur[stride] = S[u];
    const hist = [];

    for (const v of children[u]) {
      const ch = dp[v];
      const vMaxC = Math.min(maxC, sz[v]);
      const vMaxE = Math.min(D, sz[v] - 1);
      const next = new Int32Array(cur);
      const pick = new Int32Array((capC + 1) * stride);
      pick.fill(-1);
      const newMaxC = Math.min(maxC, curMaxC + vMaxC);
      const newMaxE = Math.min(D, curMaxE + 1 + vMaxE);

      for (let c1 = 0; c1 <= curMaxC; c1++) {
        const base1 = c1 * stride;
        const e1Lim = Math.min(curMaxE, D - c1);
        for (let e1 = 0; e1 <= e1Lim; e1++) {
          const val1 = cur[base1 + e1];
          if (val1 === NEG) continue;
          const c2Lim = Math.min(vMaxC, maxC - c1);
          for (let c2 = 1; c2 <= c2Lim; c2++) {
            const base2 = c2 * stride;
            const e2Lim = Math.min(vMaxE, D - (c1 + c2) - e1 - 1);
            if (e2Lim < 0) continue;
            const nc = c1 + c2;
            const nbase = nc * stride;
            for (let e2 = 0; e2 <= e2Lim; e2++) {
              const val2 = ch[base2 + e2];
              if (val2 === NEG) continue;
              const ne = e1 + 1 + e2;
              const cand = val1 + val2;
              if (cand > next[nbase + ne]) {
                next[nbase + ne] = cand;
                pick[nbase + ne] = (c2 << 8) | e2;
              }
            }
          }
        }
      }
      cur = next;
      curMaxC = newMaxC;
      curMaxE = newMaxE;
      hist.push({ v, pick });
      sz[u] += sz[v];
    }
    dp[u] = cur;
    choiceHistory[u] = hist;
  }

  let best = 0;
  let bestC = 0;
  let bestE = 0;
  const rootDp = dp[1];
  for (let c = 0; c <= Math.min(maxC, sz[1]); c++) {
    const base = c * stride;
    for (let e = 0; e <= D - c; e++) {
      if (rootDp[base + e] > best) {
        best = rootDp[base + e];
        bestC = c;
        bestE = e;
      }
    }
  }

  const chosenBuild = new Uint8Array(N + 1);
  const needChefs = new Int32Array(N + 1);

  function reconstruct(u, c, e) {
    needChefs[u] = c;
    const hist = choiceHistory[u];
    let rc = c;
    let re = e;
    for (let i = hist.length - 1; i >= 0; i--) {
      const { v, pick } = hist[i];
      const code = pick[rc * stride + re];
      if (code !== -1) {
        const c2 = code >> 8;
        const e2 = code & 255;
        reconstruct(v, c2, e2);
        rc -= c2;
        re -= (1 + e2);
      }
    }
    if (rc === 1) chosenBuild[u] = 1;
  }

  if (bestC > 0) reconstruct(1, bestC, bestE);

  const actions = [];
  function emit(u) {
    for (const v of children[u]) {
      if (needChefs[v] > 0) {
        actions.push(`transfer ${u} ${v} ${needChefs[v]}`);
      }
    }
    if (chosenBuild[u]) {
      actions.push(`build ${u}`);
    }
    for (const v of children[u]) {
      if (needChefs[v] > 0) emit(v);
    }
  }
  if (bestC > 0) emit(1);
  while (actions.length < D) actions.push('nothing');

  const out = [String(best)];
  for (let i = 0; i < D; i++) out.push(actions[i]);
  console.log(out.join('\n'));
}

solve();
