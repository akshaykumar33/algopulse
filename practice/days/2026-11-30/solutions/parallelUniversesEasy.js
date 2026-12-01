const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  
  let n = parseInt(tokens[ptr++], 10);
  let k = parseInt(tokens[ptr++], 10);
  let m = parseInt(tokens[ptr++], 10);
  
  const out = [];
  
  const isGood = (x) => {
    const a = Math.min(x, k - 1);
    const b = Math.min(x, n - k);
    return a + b >= m;
  };

  let low = 0;
  let high = Math.min(k - 1, n - k) + m;
  let ans = high;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (isGood(mid)) {
      ans = mid;
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }
  
  out.push(ans);
  console.log(out.join('\n'));
}

solve();
