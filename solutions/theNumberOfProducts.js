const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  let cnt0 = 1;
  let cnt1 = 0;
  let par = 0;
  let neg = 0;
  let pos = 0;
  for (let i = 0; i < n; i++) {
    const v = parseInt(toks[ptr++], 10);
    if (v < 0) par ^= 1;
    if (par === 0) {
      pos += cnt0;
      neg += cnt1;
      cnt0++;
    } else {
      pos += cnt1;
      neg += cnt0;
      cnt1++;
    }
  }
  console.log(neg + ' ' + pos);
}

solve();
