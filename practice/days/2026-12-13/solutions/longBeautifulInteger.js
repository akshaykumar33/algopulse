const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  const n = parseInt(tokens[0], 10);
  const k = parseInt(tokens[1], 10);
  const s = tokens[2];
  let pat = s.slice(0, k);
  let ok = true;
  for (let i = k; i < n; i++) {
    const pc = pat[i % k];
    const sc = s[i];
    if (pc !== sc) {
      ok = pc > sc;
      break;
    }
  }
  if (!ok) {
    const arr = pat.split('');
    let idx = k - 1;
    while (idx >= 0 && arr[idx] === '9') {
      arr[idx] = '0';
      idx--;
    }
    arr[idx] = String.fromCharCode(arr[idx].charCodeAt(0) + 1);
    pat = arr.join('');
  }
  const ans = pat.repeat(Math.floor(n / k)) + pat.slice(0, n % k);
  console.log(n + '\n' + ans);
}

solve();
