const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!input || !input[0]) return;
  let ptr = 0;
  const T = parseInt(input[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const ds = parseFloat(input[ptr++]);
    const dt = parseFloat(input[ptr++]);
    const d = parseFloat(input[ptr++]);
    const maxDist = ds + dt;
    const minDist = Math.abs(ds - dt);
    let ans = 0;
    if (d > maxDist) ans = d - maxDist;
    else if (d < minDist) ans = minDist - d;
    out.push(ans.toFixed(6));
  }
  console.log(out.join('\n'));
}

solve();
