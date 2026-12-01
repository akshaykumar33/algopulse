const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!tokens[0]) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const l = parseInt(tokens[ptr++], 10);
    const r = parseInt(tokens[ptr++], 10);
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      arr[i] = parseInt(tokens[ptr++], 10);
    }
    if (n <= 8) {
      let prod = 1n;
      const lb = BigInt(l);
      const rb = BigInt(r);
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          prod *= BigInt(arr[i] ^ arr[j]);
          if (prod === 0n || prod > rb) break;
        }
        if (prod === 0n || prod > rb) break;
      }
      out.push(prod >= lb && prod <= rb ? 'YES' : 'NO');
    } else {
      arr.sort();
      let dup = false;
      for (let i = 1; i < n; i++) {
        if (arr[i] === arr[i - 1]) {
          dup = true;
          break;
        }
      }
      out.push(dup && l === 0 ? 'YES' : 'NO');
    }
  }
  console.log(out.join('\n'));
}

solve();
