const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const n = +data[ptr++];
  const k = +data[ptr++];
  const m = +data[ptr++];
  const buckets = Array.from({ length: m }, () => []);
  let chosen = -1;
  for (let i = 0; i < n; i++) {
    const x = +data[ptr++];
    const r = x % m;
    if (chosen === -1) {
      buckets[r].push(x);
      if (buckets[r].length === k) chosen = r;
    }
  }
  if (chosen === -1) {
    console.log('No');
  } else {
    console.log('Yes\n' + buckets[chosen].join(' '));
  }
}

solve();
