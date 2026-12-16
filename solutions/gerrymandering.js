'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const s0 = tokens[ptr++];
    const s1 = tokens[ptr++];
    const dp0 = new Int32Array(n + 1).fill(-1);
    const dp1 = new Int32Array(n + 1).fill(-1);
    const dp2 = new Int32Array(n + 1).fill(-1);
    const g0 = i => (s0[i] === 'A' ? 1 : 0);
    const g1 = i => (s1[i] === 'A' ? 1 : 0);
    const vote = (a, b, c) => (a + b + c >= 2 ? 1 : 0);
    dp0[0] = 0;
    for (let i = 0; i < n; i++) {
      if (dp0[i] !== -1) {
        const v = dp0[i];
        if (i + 3 <= n) {
          const nv = v + vote(g0(i), g0(i + 1), g0(i + 2)) + vote(g1(i), g1(i + 1), g1(i + 2));
          if (nv > dp0[i + 3]) dp0[i + 3] = nv;
        }
        if (i + 2 <= n) {
          const nv1 = v + vote(g0(i), g0(i + 1), g1(i));
          if (nv1 > dp1[i + 1]) dp1[i + 1] = nv1;
          const nv2 = v + vote(g0(i), g1(i), g1(i + 1));
          if (nv2 > dp2[i + 1]) dp2[i + 1] = nv2;
        }
      }
      if (dp1[i] !== -1) {
        const v = dp1[i];
        if (i + 2 <= n) {
          const nv = v + vote(g0(i + 1), g1(i), g1(i + 1));
          if (nv > dp0[i + 2]) dp0[i + 2] = nv;
        }
        if (i + 4 <= n) {
          const nv = v + vote(g0(i + 1), g0(i + 2), g0(i + 3)) + vote(g1(i), g1(i + 1), g1(i + 2));
          if (nv > dp1[i + 3]) dp1[i + 3] = nv;
        }
      }
      if (dp2[i] !== -1) {
        const v = dp2[i];
        if (i + 2 <= n) {
          const nv = v + vote(g0(i), g0(i + 1), g1(i + 1));
          if (nv > dp0[i + 2]) dp0[i + 2] = nv;
        }
        if (i + 4 <= n) {
          const nv = v + vote(g0(i), g0(i + 1), g0(i + 2)) + vote(g1(i + 1), g1(i + 2), g1(i + 3));
          if (nv > dp2[i + 3]) dp2[i + 3] = nv;
        }
      }
    }
    out.push(dp0[n]);
  }
  console.log(out.join('\n'));
}

solve();
