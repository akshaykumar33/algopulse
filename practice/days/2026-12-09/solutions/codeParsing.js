const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < buf.length; i++) {
    const c = buf[i];
    if (c === 120) cx++;
    else if (c === 121) cy++;
  }
  if (cx > cy) console.log('x'.repeat(cx - cy));
  else console.log('y'.repeat(cy - cx));
}

solve();
