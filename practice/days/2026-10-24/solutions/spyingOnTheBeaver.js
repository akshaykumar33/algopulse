'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = Number(tokens[ptr++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(tokens[ptr++]);
    const p = new Int32Array(n + 1);
    for (let i = 2; i <= n; i++) p[i] = Number(tokens[ptr++]);
    const m = Number(tokens[ptr++]);
    const isDam = new Uint8Array(n + 1);
    for (let i = 0; i < m; i++) isDam[Number(tokens[ptr++])] = 1;

    if (m <= 1) {
      out.push('0');
      continue;
    }

    const openCnt = new Int32Array(n + 1);
    const openChild = new Int32Array(n + 1);
    const hasOpen = new Uint8Array(n + 1);
    const cams = [];

    for (let u = n; u >= 1; u--) {
      if (isDam[u] || openCnt[u] > 0) {
        hasOpen[u] = 1;
        if (u > 1) {
          const par = p[u];
          openCnt[par]++;
          if (openCnt[par] === 1 && !isDam[par]) openChild[par] = u;
        }
      }
    }

    for (let u = 2; u <= n; u++) {
      if (!hasOpen[u]) continue;
      const par = p[u];
      const totalOpen = openCnt[par] + (isDam[par] ? 1 : 0);
      if (totalOpen >= 2 && (isDam[par] || openChild[par] !== u)) {
        cams.push(u);
      }
    }

    out.push(cams.length === 0 ? '0' : cams.length + ' ' + cams.join(' '));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
