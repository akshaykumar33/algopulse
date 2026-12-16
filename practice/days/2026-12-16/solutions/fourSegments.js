'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 16) return;
  let ptr = 0;
  let hor = 0, ver = 0;
  const deg = new Map();
  const xs = new Set();
  const ys = new Set();
  for (let i = 0; i < 4; i++) {
    const x1 = parseInt(tokens[ptr++], 10);
    const y1 = parseInt(tokens[ptr++], 10);
    const x2 = parseInt(tokens[ptr++], 10);
    const y2 = parseInt(tokens[ptr++], 10);
    if (x1 === x2 && y1 === y2) { console.log('NO'); return; }
    if (x1 !== x2 && y1 !== y2) { console.log('NO'); return; }
    if (y1 === y2) hor++;
    else ver++;
    xs.add(x1); xs.add(x2);
    ys.add(y1); ys.add(y2);
    const k1 = x1 + ',' + y1;
    const k2 = x2 + ',' + y2;
    deg.set(k1, (deg.get(k1) || 0) + 1);
    deg.set(k2, (deg.get(k2) || 0) + 1);
  }
  if (hor !== 2 || ver !== 2 || xs.size !== 2 || ys.size !== 2 || deg.size !== 4) {
    console.log('NO');
    return;
  }
  for (const v of deg.values()) {
    if (v !== 2) { console.log('NO'); return; }
  }
  console.log('YES');
}

solve();
