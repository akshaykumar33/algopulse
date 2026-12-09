const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (tokens.length < 2) return;
  const r = tokens[0];
  const k = tokens[1];
  const rx = r.charCodeAt(0) - 97;
  const ry = r.charCodeAt(1) - 49;
  const kx = k.charCodeAt(0) - 97;
  const ky = k.charCodeAt(1) - 49;
  let ans = 0;
  for (let x = 0; x < 8; x++) {
    for (let y = 0; y < 8; y++) {
      if (x === rx || y === ry) continue;
      if (x === kx && y === ky) continue;
      const dkx = Math.abs(x - kx);
      const dky = Math.abs(y - ky);
      if ((dkx === 1 && dky === 2) || (dkx === 2 && dky === 1)) continue;
      const drx = Math.abs(x - rx);
      const dry = Math.abs(y - ry);
      if ((drx === 1 && dry === 2) || (drx === 2 && dry === 1)) continue;
      ans++;
    }
  }
  console.log(ans);
}

solve();
