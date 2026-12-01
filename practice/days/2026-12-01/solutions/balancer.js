const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!input || input.length < 2) return;
  let ptr = 0;
  const n = parseInt(input[ptr++], 10);

  const a = new BigInt64Array(n);
  let sum = 0n;
  for (let i = 0; i < n; i++) {
    a[i] = BigInt(input[ptr++]);
    sum += a[i];
  }

  const target = sum / BigInt(n);
  let excess = 0n;
  let moves = 0n;

  for (let i = 0; i < n - 1; i++) {
    excess += a[i] - target;
    moves += excess < 0n ? -excess : excess;
  }

  console.log(moves.toString());
}

solve();
