const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf-8').trim();
  if (!s) return;
  let n = parseInt(s, 10);
  if (n === 1) {
    console.log('1 0');
    return;
  }
  let minVal = 1;
  const exps = [];
  for (let p = 2; p * p <= n; p++) {
    if (n % p === 0) {
      minVal *= p;
      let e = 0;
      while (n % p === 0) {
        n = (n / p) | 0;
        e++;
      }
      exps.push(e);
    }
  }
  if (n > 1) {
    minVal *= n;
    exps.push(1);
  }
  let mx = 0;
  for (let i = 0; i < exps.length; i++) if (exps[i] > mx) mx = exps[i];
  let k = 0;
  let pw = 1;
  while (pw < mx) {
    pw <<= 1;
    k++;
  }
  let allSame = true;
  for (let i = 0; i < exps.length; i++) {
    if (exps[i] !== pw) {
      allSame = false;
      break;
    }
  }
  const ops = k + (allSame ? 0 : 1);
  console.log(minVal + ' ' + ops);
}

solve();
