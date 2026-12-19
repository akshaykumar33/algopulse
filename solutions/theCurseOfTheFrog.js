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
    const x = BigInt(tokens[ptr++]);
    let free = 0n;
    let maxGain = -1000000000000000000000000000000n;
    for (let i = 0; i < n; i++) {
      const a = BigInt(tokens[ptr++]);
      const b = BigInt(tokens[ptr++]);
      const c = BigInt(tokens[ptr++]);
      free += a * (b - 1n);
      const g = a * b - c;
      if (g > maxGain) maxGain = g;
    }
    if (free >= x) {
      out.push('0');
    } else if (maxGain <= 0n) {
      out.push('-1');
    } else {
      const rem = x - free;
      out.push(((rem + maxGain - 1n) / maxGain).toString());
    }
  }
  console.log(out.join('\n'));
}
solve();

