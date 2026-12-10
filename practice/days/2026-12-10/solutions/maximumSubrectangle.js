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
  const m = nextInt();
  const prefA = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) prefA[i] = prefA[i - 1] + nextInt();
  const prefB = new Int32Array(m + 1);
  for (let i = 1; i <= m; i++) prefB[i] = prefB[i - 1] + nextInt();
  const x = nextInt();

  const minA = new Int32Array(n + 1);
  minA.fill(1000000000);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j <= n; j++) {
      const s = prefA[j] - prefA[i];
      const l = j - i;
      if (s < minA[l]) minA[l] = s;
    }
  }

  const minB = new Int32Array(m + 1);
  minB.fill(1000000000);
  for (let i = 0; i < m; i++) {
    for (let j = i + 1; j <= m; j++) {
      const s = prefB[j] - prefB[i];
      const l = j - i;
      if (s < minB[l]) minB[l] = s;
    }
  }

  let ans = 0;
  let j = m;
  for (let i = 1; i <= n; i++) {
    while (j >= 1 && minA[i] * minB[j] > x) j--;
    if (j >= 1 && i * j > ans) ans = i * j;
  }

  console.log(String(ans));
}

solve();
