const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(data[ptr++], 10);

const output = [];

function solveCase() {
  const S = readInt();
  const C = readInt();
  const sx = new Int32Array(S);
  const sy = new Int32Array(S);
  const cap = new Int32Array(S);
  for (let i = 0; i < S; i++) {
    sx[i] = readInt();
    sy[i] = readInt();
    cap[i] = readInt();
  }

  const cx = new Int32Array(C);
  const cy = new Int32Array(C);
  const distSq = new Float64Array(C * S);
  for (let i = 0; i < C; i++) {
    const x = readInt();
    const y = readInt();
    cx[i] = x;
    cy[i] = y;
    const base = i * S;
    for (let j = 0; j < S; j++) {
      const dx = x - sx[j];
      const dy = y - sy[j];
      distSq[base + j] = dx * dx + dy * dy;
    }
  }

  const used = new Int32Array(S);
  const matchComp = new Int32Array(C);
  matchComp.fill(-1);
  const assigned = new Array(S);
  for (let i = 0; i < S; i++) assigned[i] = [];

  const apBest = new Float64Array(S);
  const apVis = new Uint8Array(S);
  const apPrevAp = new Int32Array(S);
  const apPrevComp = new Int32Array(S);

  let curAns = 0;

  for (let k = 0; k < C; k++) {
    const baseK = k * S;
    for (let j = 0; j < S; j++) {
      apBest[j] = distSq[baseK + j];
      apVis[j] = 0;
      apPrevAp[j] = -1;
      apPrevComp[j] = k;
    }

    let target = -1;
    let bestD = Infinity;

    for (let iter = 0; iter < S; iter++) {
      let u = -1;
      let uD = Infinity;
      for (let j = 0; j < S; j++) {
        if (!apVis[j] && apBest[j] < uD) {
          uD = apBest[j];
          u = j;
        }
      }
      if (u === -1) break;
      apVis[u] = 1;
      if (used[u] < cap[u]) {
        target = u;
        bestD = uD;
        break;
      }

      const list = assigned[u];
      for (let v = 0; v < S; v++) {
        if (apVis[v]) continue;
        let minEdge = Infinity;
        let minComp = -1;
        for (let li = 0; li < list.length; li++) {
          const comp = list[li];
          const w = distSq[comp * S + v];
          if (w < minEdge) {
            minEdge = w;
            minComp = comp;
          }
        }
        const cand = uD > minEdge ? uD : minEdge;
        if (cand < apBest[v]) {
          apBest[v] = cand;
          apPrevAp[v] = u;
          apPrevComp[v] = minComp;
        }
      }
    }

    if (bestD > curAns) curAns = bestD;

    let curAp = target;
    used[curAp]++;
    while (curAp !== -1) {
      const comp = apPrevComp[curAp];
      const prevAp = apPrevAp[curAp];
      if (prevAp !== -1) {
        const list = assigned[prevAp];
        const idx = list.indexOf(comp);
        if (idx !== -1) {
          list[idx] = list[list.length - 1];
          list.pop();
        }
      }
      assigned[curAp].push(comp);
      matchComp[comp] = curAp;
      curAp = prevAp;
    }

    output.push(Math.sqrt(curAns).toFixed(3));
  }
}

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    solveCase();
    if (tc + 1 < T) output.push('');
  }
  console.log(output.join('\n'));
}

solve();
