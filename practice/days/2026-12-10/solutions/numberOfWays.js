const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  function nextInt() {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    let sign = 1;
    if (raw.charCodeAt(ptr) === 45) {
      sign = -1;
      ptr++;
    }
    let val = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      val = val * 10 + (c - 48);
      ptr++;
    }
    return val * sign;
  }

  const n = nextInt();
  const a = new Int32Array(n);
  let total = 0;
  for (let i = 0; i < n; i++) {
    const v = nextInt();
    a[i] = v;
    total += v;
  }

  if (n < 3 || total % 3 !== 0) {
    console.log('0');
    return;
  }

  const target = total / 3;
  const target2 = target * 2;
  let pref = 0;
  let cnt1 = 0;
  let ans = 0;
  for (let i = 0; i < n - 1; i++) {
    pref += a[i];
    if (pref === target2) ans += cnt1;
    if (pref === target) cnt1++;
  }

  console.log(String(ans));
}

solve();
