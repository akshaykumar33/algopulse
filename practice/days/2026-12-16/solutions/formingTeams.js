'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < m; i++) {
    const u = parseInt(tokens[ptr++], 10);
    const v = parseInt(tokens[ptr++], 10);
    adj[u].push(v);
    adj[v].push(u);
  }
  const color = new Int8Array(n + 1);
  let bench = 0;
  for (let i = 1; i <= n; i++) {
    if (color[i] !== 0) continue;
    const q = [i];
    color[i] = 1;
    let odd = false;
    for (let qh = 0; qh < q.length; qh++) {
      const u = q[qh];
      for (const v of adj[u]) {
        if (color[v] === 0) {
          color[v] = -color[u];
          q.push(v);
        } else if (color[v] === color[u]) {
          odd = true;
        }
      }
    }
    if (odd) bench++;
  }
  if ((n - bench) % 2 === 1) bench++;
  console.log(bench);
}

solve();
