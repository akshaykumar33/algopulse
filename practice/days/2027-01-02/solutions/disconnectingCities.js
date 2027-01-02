const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function dinicMinCut(n, src, sink, cap) {
  const N = n;
  const level = new Int32Array(N);
  const it = new Int32Array(N);
  const queue = new Int32Array(N);
  const flow = new Float64Array(N * N);

  let maxFlow = 0;
  while (true) {
    level.fill(-1);
    let qh = 0;
    let qt = 0;
    queue[qt++] = src;
    level[src] = 0;
    while (qh < qt) {
      const u = queue[qh++];
      const base = u * N;
      for (let v = 0; v < N; v++) {
        if (level[v] === -1 && cap[base + v] - flow[base + v] > 0) {
          level[v] = level[u] + 1;
          queue[qt++] = v;
        }
      }
    }
    if (level[sink] === -1) break;
    it.fill(0);

    const stV = new Int32Array(N + 1);
    const stF = new Float64Array(N + 1);
    while (true) {
      let top = 0;
      stV[0] = src;
      stF[0] = 1e18;
      while (top >= 0) {
        const u = stV[top];
        if (u === sink) {
          const pushed = stF[top];
          maxFlow += pushed;
          for (let i = 0; i < top; i++) {
            const a = stV[i];
            const b = stV[i + 1];
            flow[a * N + b] += pushed;
            flow[b * N + a] -= pushed;
          }
          let newTop = top - 1;
          while (newTop >= 0) {
            const a = stV[newTop];
            const b = stV[newTop + 1];
            if (cap[a * N + b] - flow[a * N + b] <= 0) {
              top = newTop;
            }
            newTop--;
          }
          top--;
          break;
        }
        const base = u * N;
        let found = false;
        while (it[u] < N) {
          const v = it[u];
          const rem = cap[base + v] - flow[base + v];
          if (rem > 0 && level[v] === level[u] + 1) {
            stV[top + 1] = v;
            stF[top + 1] = stF[top] < rem ? stF[top] : rem;
            top++;
            found = true;
            break;
          }
          it[u]++;
        }
        if (!found) {
          level[u] = -1;
          top--;
        }
      }
      if (top < 0) break;
    }
  }

  const reachable = new Uint8Array(N);
  let qh = 0;
  let qt = 0;
  queue[qt++] = src;
  reachable[src] = 1;
  while (qh < qt) {
    const u = queue[qh++];
    const base = u * N;
    for (let v = 0; v < N; v++) {
      if (!reachable[v] && cap[base + v] - flow[base + v] > 0) {
        reachable[v] = 1;
        queue[qt++] = v;
      }
    }
  }

  return { maxFlow, reachable };
}

function solveCase(origN, k, origW) {
  let n = origN;
  let w = new Array(n);
  for (let i = 0; i < n; i++) {
    w[i] = new Float64Array(origW[i]);
  }

  while (n > k) {
    let contracted = false;
    for (let t = 0; t < k; t++) {
      const totalV = n + 1;
      const sink = n;
      const cap = new Float64Array(totalV * totalV);
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          cap[i * totalV + j] = w[i][j];
        }
      }
      for (let j = 0; j < k; j++) {
        if (j !== t) cap[j * totalV + sink] = 1e15;
      }
      const { reachable } = dinicMinCut(totalV, t, sink, cap);
      let cnt = 0;
      for (let i = k; i < n; i++) {
        if (reachable[i]) cnt++;
      }
      if (cnt > 0) {
        const keep = [];
        for (let i = 0; i < n; i++) {
          if (i < k || !reachable[i]) keep.push(i);
        }
        const nn = keep.length;
        const nw = new Array(nn);
        for (let i = 0; i < nn; i++) nw[i] = new Float64Array(nn);
        for (let i = 0; i < n; i++) {
          const ci = i < k || !reachable[i] ? i : t;
          for (let j = 0; j < n; j++) {
            const cj = j < k || !reachable[j] ? j : t;
            if (ci === cj) continue;
            nw[keep.indexOf(ci)][keep.indexOf(cj)] += w[i][j];
          }
        }
        n = nn;
        w = nw;
        contracted = true;
        break;
      }
    }
    if (!contracted) break;
  }

  let totalWeight = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      totalWeight += w[i][j];
    }
  }

  let baseCut = 0;
  for (let i = 0; i < k; i++) {
    for (let j = i + 1; j < k; j++) {
      baseCut += w[i][j];
    }
  }

  const m = n - k;
  if (m === 0) return baseCut;

  if (m === 1) {
    let best = -1;
    const u = k;
    for (let g = 0; g < k; g++) {
      if (w[u][g] > best) best = w[u][g];
    }
    return totalWeight - best;
  }

  let pow3 = 1;
  let useDp = true;
  for (let i = 0; i < m; i++) {
    pow3 *= 3;
    if (pow3 * k > 4500000) {
      useDp = false;
      break;
    }
  }

  if (useDp) {
    const full = 1 << m;
    const subW = new Float64Array(full);
    for (let mask = 1; mask < full; mask++) {
      const lsb = mask & -mask;
      const b = 31 - Math.clz32(lsb);
      const prev = mask ^ lsb;
      let add = 0;
      const wb = w[k + b];
      let tmp = prev;
      while (tmp) {
        const l2 = tmp & -tmp;
        const c = 31 - Math.clz32(l2);
        add += wb[k + c];
        tmp ^= l2;
      }
      subW[mask] = subW[prev] + add;
    }

    let dp = new Float64Array(full);
    let ndp = new Float64Array(full);
    const toT = new Float64Array(full);

    for (let g = 0; g < k; g++) {
      const wg = w[g];
      toT[0] = 0;
      for (let mask = 1; mask < full; mask++) {
        const lsb = mask & -mask;
        const b = 31 - Math.clz32(lsb);
        toT[mask] = toT[mask ^ lsb] + wg[k + b];
      }

      if (g === 0) {
        for (let mask = 0; mask < full; mask++) {
          dp[mask] = subW[mask] + toT[mask];
        }
      } else {
        for (let mask = 0; mask < full; mask++) {
          let best = dp[mask];
          for (let sub = mask; sub > 0; sub = (sub - 1) & mask) {
            const val = dp[mask ^ sub] + subW[sub] + toT[sub];
            if (val > best) best = val;
          }
          ndp[mask] = best;
        }
        const t = dp;
        dp = ndp;
        ndp = t;
      }
    }

    return totalWeight - dp[full - 1];
  }

  let bestCut = totalWeight;

  const evalAssign = (assign) => {
    let cut = baseCut;
    for (let i = 0; i < m; i++) {
      const gi = assign[i];
      for (let t = 0; t < k; t++) {
        if (t !== gi) cut += w[k + i][t];
      }
      for (let j = i + 1; j < m; j++) {
        if (assign[j] !== gi) cut += w[k + i][k + j];
      }
    }
    return cut;
  };

  const assign = new Int32Array(m);
  for (let g = 0; g < k; g++) {
    assign.fill(g);
    let cut = evalAssign(assign);
    if (cut < bestCut) bestCut = cut;
    let improved = true;
    while (improved) {
      improved = false;
      for (let i = 0; i < m; i++) {
        const curG = assign[i];
        let curGain = w[k + i][curG];
        for (let j = 0; j < m; j++) {
          if (i !== j && assign[j] === curG) curGain += w[k + i][k + j];
        }
        let bestG = curG;
        let bestGain = curGain;
        for (let ng = 0; ng < k; ng++) {
          if (ng === curG) continue;
          let gGain = w[k + i][ng];
          for (let j = 0; j < m; j++) {
            if (i !== j && assign[j] === ng) gGain += w[k + i][k + j];
          }
          if (gGain > bestGain) {
            bestGain = gGain;
            bestG = ng;
          }
        }
        if (bestG !== curG) {
          assign[i] = bestG;
          cut -= (bestGain - curGain);
          improved = true;
        }
      }
    }
    if (cut < bestCut) bestCut = cut;
  }

  for (let i = 0; i < m; i++) {
    let bestG = 0;
    for (let g = 1; g < k; g++) {
      if (w[k + i][g] > w[k + i][bestG]) bestG = g;
    }
    assign[i] = bestG;
  }
  let gCut = evalAssign(assign);
  let imp = true;
  while (imp) {
    imp = false;
    for (let i = 0; i < m; i++) {
      const curG = assign[i];
      let curGain = w[k + i][curG];
      for (let j = 0; j < m; j++) {
        if (i !== j && assign[j] === curG) curGain += w[k + i][k + j];
      }
      let bestG = curG;
      let bestGain = curGain;
      for (let ng = 0; ng < k; ng++) {
        if (ng === curG) continue;
        let gGain = w[k + i][ng];
        for (let j = 0; j < m; j++) {
          if (i !== j && assign[j] === ng) gGain += w[k + i][k + j];
        }
        if (gGain > bestGain) {
          bestGain = gGain;
          bestG = ng;
        }
      }
      if (bestG !== curG) {
        assign[i] = bestG;
        gCut -= (bestGain - curGain);
        imp = true;
      }
    }
  }
  if (gCut < bestCut) bestCut = gCut;

  let isoSum = 0;
  for (let t = 0; t < k; t++) {
    const totalV = n + 1;
    const sink = n;
    const cap = new Float64Array(totalV * totalV);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) cap[i * totalV + j] = w[i][j];
    }
    for (let j = 0; j < k; j++) {
      if (j !== t) cap[j * totalV + sink] = 1e15;
    }
    const { maxFlow } = dinicMinCut(totalV, t, sink, cap);
    isoSum += maxFlow;
  }
  const isoLB = Math.ceil(isoSum / 2);
  if (bestCut <= isoLB) return bestCut;

  const toG = new Float64Array(m * k);
  const totToG = new Float64Array(m);
  const used = new Uint8Array(m);
  const remList = new Int32Array(m);
  for (let i = 0; i < m; i++) {
    let s = 0;
    for (let g = 0; g < k; g++) {
      const val = w[k + i][g];
      toG[i * k + g] = val;
      s += val;
    }
    totToG[i] = s;
  }

  const orderBuf = new Array(m + 1);
  for (let i = 0; i <= m; i++) orderBuf[i] = new Int32Array(k);
  const costBuf = new Array(m + 1);
  for (let i = 0; i <= m; i++) costBuf[i] = new Float64Array(k);

  function dfs(depth, curCut) {
    if (depth === m) {
      if (curCut < bestCut) bestCut = curCut;
      return;
    }

    let lb = curCut;
    let pick = -1;
    let pickMax1 = 0;
    let bestScore = -1;
    let rCnt = 0;

    for (let i = 0; i < m; i++) {
      if (used[i]) continue;
      remList[rCnt++] = i;
      const base = i * k;
      let max1 = -1;
      let max2 = -1;
      for (let g = 0; g < k; g++) {
        const v = toG[base + g];
        if (v > max1) {
          max2 = max1;
          max1 = v;
        } else if (v > max2) {
          max2 = v;
        }
      }
      lb += totToG[i] - max1;
      const score = max1 - max2;
      if (score > bestScore) {
        bestScore = score;
        pick = i;
        pickMax1 = max1;
      }
    }

    if (lb >= bestCut) return;

    const ord = orderBuf[depth];
    const cst = costBuf[depth];
    const pBase = pick * k;
    const pTot = totToG[pick];
    for (let g = 0; g < k; g++) {
      ord[g] = g;
      cst[g] = pTot - toG[pBase + g];
    }
    for (let i = 1; i < k; i++) {
      const og = ord[i];
      const oc = cst[i];
      let j = i - 1;
      while (j >= 0 && cst[j] > oc) {
        ord[j + 1] = ord[j];
        cst[j + 1] = cst[j];
        j--;
      }
      ord[j + 1] = og;
      cst[j + 1] = oc;
    }

    used[pick] = 1;
    const wp = w[k + pick];
    for (let idx = 0; idx < k; idx++) {
      const g = ord[idx];
      const addCut = cst[idx];
      const nextCut = curCut + addCut;
      if (nextCut >= bestCut) break;
      if (lb - (pTot - pickMax1) + addCut >= bestCut) break;

      for (let j = 0; j < m; j++) {
        if (used[j]) continue;
        const e = wp[k + j];
        toG[j * k + g] += e;
        totToG[j] += e;
      }

      dfs(depth + 1, nextCut);

      for (let j = 0; j < m; j++) {
        if (used[j]) continue;
        const e = wp[k + j];
        toG[j * k + g] -= e;
        totToG[j] -= e;
      }
    }
    used[pick] = 0;
  }

  dfs(0, baseCut);
  return bestCut;
}

function solve() {
  if (!input[0]) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const w = new Array(n);
    for (let i = 0; i < n; i++) {
      w[i] = new Float64Array(n);
      for (let j = 0; j < n; j++) {
        w[i][j] = readInt();
      }
    }
    print(solveCase(n, k, w));
  }
}

solve();
printAll();
