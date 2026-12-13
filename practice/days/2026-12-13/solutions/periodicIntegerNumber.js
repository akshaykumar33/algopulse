const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  const l = parseInt(tokens[0], 10);
  const a = tokens[1];
  const n = a.length;
  if (n % l !== 0) {
    const k = Math.floor(n / l) + 1;
    const pat = '1' + '0'.repeat(l - 1);
    console.log(pat.repeat(k));
    return;
  }
  const k = n / l;
  let pat = a.slice(0, l);
  let greater = false;
  for (let i = l; i < n; i++) {
    const pc = pat[i % l];
    const ac = a[i];
    if (pc !== ac) {
      greater = pc > ac;
      break;
    }
  }
  if (greater) {
    console.log(pat.repeat(k));
    return;
  }
  const arr = pat.split('');
  let idx = l - 1;
  while (idx >= 0 && arr[idx] === '9') {
    arr[idx] = '0';
    idx--;
  }
  if (idx < 0) {
    const unit = '1' + '0'.repeat(l - 1);
    console.log(unit.repeat(k + 1));
  } else {
    arr[idx] = String.fromCharCode(arr[idx].charCodeAt(0) + 1);
    console.log(arr.join('').repeat(k));
  }
}

solve();
