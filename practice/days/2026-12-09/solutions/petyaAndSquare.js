const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const m = +data[ptr++];
  const x = +data[ptr++];
  const y = +data[ptr++];
  const n = m >> 1;
  const midX = x === n || x === n + 1;
  const midY = y === n || y === n + 1;
  console.log(midX && midY ? 'NO' : 'YES');
}

solve();
