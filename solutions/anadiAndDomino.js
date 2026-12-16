'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const edges = [];
  for (let i = 0; i < m; i++) {
    edges.push([parseInt(tokens[ptr++], 10), parseInt(tokens[ptr++], 10)]);
  }
  if (n <= 6) {
    console.log(m);
    return;
  }
  let best = 0;
  for (let u = 1; u <= 7; u++) {
    for (let v = u + 1; v <= 7; v++) {
      const seen = new Set();
      for (let i = 0; i < m; i++) {
        let a = edges[i][0];
        let b = edges[i][1];
        if (a === v) a = u;
        if (b === v) b = u;
        if (a > b) { const t = a; a = b; b = t; }
        seen.add(a * 10 + b);
      }
      if (seen.size > best) best = seen.size;
    }
  }
  console.log(best);
}

solve();
