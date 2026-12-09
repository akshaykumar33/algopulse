const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);
  const base = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const leap = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const cal = [
    ...base,
    ...base,
    ...base,
    ...leap,
    ...base,
    ...base,
  ];
  let ok = false;
  for (let i = 0; i + n <= cal.length; i++) {
    let match = true;
    for (let j = 0; j < n; j++) {
      if (cal[i + j] !== a[j]) {
        match = false;
        break;
      }
    }
    if (match) {
      ok = true;
      break;
    }
  }
  console.log(ok ? 'YES' : 'NO');
}

solve();
