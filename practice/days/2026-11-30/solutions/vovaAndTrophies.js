const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!input || input.length < 2) return;
  const n = parseInt(input[0], 10);
  const s = input[1];

  let totalG = 0;
  for (let i = 0; i < n; i++) {
    if (s[i] === 'G') totalG++;
  }

  if (totalG === 0) {
    console.log(0);
    return;
  }
  if (totalG === n) {
    console.log(n);
    return;
  }

  const left = new Int32Array(n);
  const right = new Int32Array(n);

  let cur = 0;
  for (let i = 0; i < n; i++) {
    if (s[i] === 'G') cur++;
    else cur = 0;
    left[i] = cur;
  }

  cur = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (s[i] === 'G') cur++;
    else cur = 0;
    right[i] = cur;
  }

  let ans = 0;
  for (let i = 0; i < n; i++) {
    if (s[i] === 'G') {
      if (left[i] > ans) ans = left[i];
    }
  }
  if (ans < totalG) ans++;

  for (let i = 0; i < n; i++) {
    if (s[i] === 'S') {
      const l = i > 0 ? left[i - 1] : 0;
      const r = i + 1 < n ? right[i + 1] : 0;
      let len = l + r;
      if (len < totalG) len++;
      if (len > ans) ans = len;
    }
  }

  console.log(ans);
}

solve();
