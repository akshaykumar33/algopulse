'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = Number(tokens[ptr++]);
  const out = [];
  for (let i = 0; i < t; i++) {
    const n = Number(tokens[ptr++]);
    const m = Number(tokens[ptr++]);
    const k = Number(tokens[ptr++]);
    out.push(Math.max(0, Math.abs(n - m) - k));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
