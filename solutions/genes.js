const fs = require('fs');
const toks = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
if (toks[0]) {
  const a = toks[0];
  const b = toks[1];
  if (a === 'R' || b === 'R') console.log('R');
  else if (a === 'B' || b === 'B') console.log('B');
  else console.log('G');
}
