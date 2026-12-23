'use strict';

const fs = require('fs');

const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const DR = [-1, 1, 0, 0];
const DC = [0, 0, -1, 1];

function solve() {
  const t = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const m = parseInt(data[ptr++], 10);
    const n = parseInt(data[ptr++], 10);
    const grid = new Array(m);
    for (let i = 0; i < m; i++) grid[i] = data[ptr++];
    const p = parseFloat(data[ptr++]);
    const q = (1 - p) / 3;

    const total = m * n;
    const isWall = new Uint8Array(total);
    const isGoal = new Uint8Array(total);
    const isGate = new Uint8Array(total);
    const gates = [];
    let start = 0;

    for (let r = 0; r < m; r++) {
      const row = grid[r];
      for (let c = 0; c < n; c++) {
        const ch = row[c];
        const id = r * n + c;
        if (ch === '#') isWall[id] = 1;
        else if (ch === '*') isGoal[id] = 1;
        else if (ch === '@') {
          isGate[id] = 1;
          gates.push(id);
        } else if (ch === 'S') start = id;
      }
    }

    const canReach = new Uint8Array(total);
    const queue = new Int32Array(total);
    let qh = 0;
    let qt = 0;
    for (let i = 0; i < total; i++) {
      if (isGoal[i]) {
        canReach[i] = 1;
        queue[qt++] = i;
      }
    }
    let gateReached = false;
    while (qh < qt) {
      const u = queue[qh++];
      const r = (u / n) | 0;
      const c = u - r * n;
      if (isGate[u] && !gateReached) {
        gateReached = true;
        for (let gi = 0; gi < gates.length; gi++) {
          const g = gates[gi];
          if (!canReach[g]) {
            canReach[g] = 1;
            queue[qt++] = g;
          }
        }
      }
      for (let d = 0; d < 4; d++) {
        const nr = r + DR[d];
        const nc = c + DC[d];
        if (nr >= 0 && nr < m && nc >= 0 && nc < n) {
          const v = nr * n + nc;
          if (!isWall[v] && !canReach[v]) {
            canReach[v] = 1;
            queue[qt++] = v;
          }
        }
      }
    }

    const nbr = new Int32Array(total * 4);
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        const u = r * n + c;
        const base = u * 4;
        for (let d = 0; d < 4; d++) {
          const nr = r + DR[d];
          const nc = c + DC[d];
          if (nr >= 0 && nr < m && nc >= 0 && nc < n && !isWall[nr * n + nc]) {
            nbr[base + d] = nr * n + nc;
          } else {
            nbr[base + d] = u;
          }
        }
      }
    }

    const e = new Float64Array(total);
    const numGates = gates.length;

    for (let iter = 0; iter < 5000; iter++) {
      let gateSum = 0;
      for (let gi = 0; gi < numGates; gi++) gateSum += e[gates[gi]];

      let maxDiff = 0;
      for (let u = 0; u < total; u++) {
        if (isWall[u] || isGoal[u] || !canReach[u]) continue;
        const base = u * 4;
        let best = 1e100;
        for (let d = 0; d < 4; d++) {
          let stay = 0;
          let sum = 0;
          for (let k = 0; k < 4; k++) {
            const prob = k === d ? p : q;
            const v = nbr[base + k];
            if (v === u) stay += prob;
            else sum += prob * e[v];
          }
          if (stay < 1 - 1e-12) {
            const val = (1 + sum) / (1 - stay);
            if (val < best) best = val;
          }
        }
        if (isGate[u] && numGates >= 2) {
          const val = 1 + (gateSum - e[u]) / (numGates - 1);
          if (val < best) best = val;
        }
        if (best < 1e99) {
          const diff = Math.abs(best - e[u]);
          if (diff > maxDiff) maxDiff = diff;
          if (isGate[u]) {
            gateSum += best - e[u];
          }
          e[u] = best;
        }
      }
      if (maxDiff < 1e-9) break;
    }

    out.push(e[start].toFixed(2));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
