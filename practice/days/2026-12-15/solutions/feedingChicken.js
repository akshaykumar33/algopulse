'use strict';

const fs = require('fs');

const ALPHA = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const r = parseInt(tokens[ptr++], 10);
    const c = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    const grid = new Array(r);
    let totalRice = 0;
    for (let i = 0; i < r; i++) {
      const row = tokens[ptr++];
      grid[i] = row;
      for (let j = 0; j < c; j++) {
        if (row[j] === 'R') totalRice++;
      }
    }
    const base = Math.floor(totalRice / k);
    const rem = totalRice % k;
    const res = new Array(r);
    for (let i = 0; i < r; i++) res[i] = new Array(c);
    let idx = 0;
    let need = base + (idx < rem ? 1 : 0);
    let got = 0;
    for (let i = 0; i < r; i++) {
      const start = i % 2 === 0 ? 0 : c - 1;
      const step = i % 2 === 0 ? 1 : -1;
      for (let cnt = 0, j = start; cnt < c; cnt++, j += step) {
        res[i][j] = ALPHA[idx];
        if (grid[i][j] === 'R') {
          got++;
          if (got === need && idx + 1 < k) {
            idx++;
            got = 0;
            need = base + (idx < rem ? 1 : 0);
          }
        }
      }
    }
    for (let i = 0; i < r; i++) out.push(res[i].join(''));
  }
  console.log(out.join('\n'));
}

solve();
