'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const n = parseInt(tokens[ptr++], 10);
  const cntA = new Map();
  for (let i = 0; i < n; i++) {
    const v = parseInt(tokens[ptr++], 10);
    cntA.set(v, (cntA.get(v) || 0) + 1);
  }
  const m = parseInt(tokens[ptr++], 10);
  const cntB = new Map();
  for (let i = 0; i < m; i++) {
    const v = parseInt(tokens[ptr++], 10);
    cntB.set(v, (cntB.get(v) || 0) + 1);
  }
  const res = [];
  for (const [k, v] of cntB) {
    if (v > (cntA.get(k) || 0)) res.push(k);
  }
  res.sort((a, b) => a - b);
  console.log(res.join(' '));
}

solve();
