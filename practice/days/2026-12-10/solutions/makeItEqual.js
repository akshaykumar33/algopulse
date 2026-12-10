const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  function nextInt() {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    let val = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      val = val * 10 + (c - 48);
      ptr++;
    }
    return val;
  }

  const n = nextInt();
  const k = nextInt();
  let minH = 200005;
  let maxH = 0;
  const cnt = new Int32Array(200005);
  for (let i = 0; i < n; i++) {
    const h = nextInt();
    cnt[h]++;
    if (h < minH) minH = h;
    if (h > maxH) maxH = h;
  }

  for (let h = maxH - 1; h > minH; h--) {
    cnt[h] += cnt[h + 1];
  }

  let ans = 0;
  let cur = 0;
  for (let h = maxH; h > minH; h--) {
    if (cur + cnt[h] > k) {
      ans++;
      cur = cnt[h];
    } else {
      cur += cnt[h];
    }
  }
  if (cur > 0) ans++;

  console.log(String(ans));
}

solve();
