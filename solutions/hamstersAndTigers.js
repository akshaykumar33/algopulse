const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const s = tokens[ptr++];

  let minOps = Infinity;

  for (let start = 0; start < n; ++start) {
    let currentOps = 0;
    for (let i = 0; i < n; ++i) {
      const charIndex = (start + i) % n;
      const expectedChar = (i % 2 === 0) ? 'H' : 'T';
      if (s[charIndex] !== expectedChar) {
        currentOps++;
      }
    }
    minOps = Math.min(minOps, currentOps);
  }

  console.log(minOps);
}

solve();
