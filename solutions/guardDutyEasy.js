const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!input || input.length < 2) return;
  const r = parseInt(input[0], 10);
  const b = parseInt(input[1], 10);

  if (r === b) {
    console.log('Yes');
  } else {
    console.log('No');
  }
}

solve();
