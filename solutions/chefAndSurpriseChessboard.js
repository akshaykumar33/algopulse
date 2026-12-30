'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readStr = () => data[ptr++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!data[0]) return;
  const N = readInt();
  const M = readInt();
  const W = M + 1;
  const pref = new Int32Array((N + 1) * W);

  for (let i = 0; i < N; i++) {
    const s = readStr();
    const rCur = (i + 1) * W;
    const rPrev = i * W;
    for (let j = 0; j < M; j++) {
      const bit = s.charCodeAt(j) - 48;
      const mis = bit !== ((i + j) & 1) ? 1 : 0;
      pref[rCur + j + 1] = pref[rPrev + j + 1] + pref[rCur + j] - pref[rPrev + j] + mis;
    }
  }

  const maxS = N < M ? N : M;
  const minCost = new Int32Array(maxS + 1);
  for (let s = 1; s <= maxS; s++) {
    const area = s * s;
    let best = area;
    const rLim = N - s;
    const cLim = M - s;
    for (let i = 0; i <= rLim; i++) {
      const r1 = i * W;
      const r2 = (i + s) * W;
      for (let j = 0; j <= cLim; j++) {
        const m0 = pref[r2 + j + s] - pref[r1 + j + s] - pref[r2 + j] + pref[r1 + j];
        const m1 = area - m0;
        const c = m0 < m1 ? m0 : m1;
        if (c < best) best = c;
      }
    }
    minCost[s] = best;
  }

  const maxC = N * M;
  const bestS = new Int32Array(maxC + 1);
  let cur = 0;
  for (let c = 0; c <= maxC; c++) {
    while (cur < maxS && minCost[cur + 1] <= c) cur++;
    bestS[c] = cur;
  }

  const Q = readInt();
  for (let i = 0; i < Q; i++) {
    const c = readInt();
    print(c >= maxC ? maxS : bestS[c]);
  }
}

solve();
printAll();
