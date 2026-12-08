const fs = require('fs');

function solve() {
  const useFile = fs.existsSync('input.txt');
  const raw = fs.readFileSync(useFile ? 'input.txt' : 0, 'utf-8').trim().split(/\s+/);
  if (!raw[0]) return;
  let ptr = 0;
  const n = parseInt(raw[ptr++], 10);
  const freq = new Int32Array(5001);
  for (let i = 0; i < n; i++) freq[parseInt(raw[ptr++], 10)]++;
  const pref = new Int32Array(5001);
  for (let i = 1; i <= 5000; i++) pref[i] = pref[i - 1] + freq[i];
  let kept = 0;
  for (let mn = 1; mn <= 5000; mn++) {
    const mx = Math.min(5000, 2 * mn);
    const cur = pref[mx] - pref[mn - 1];
    if (cur > kept) kept = cur;
  }
  const ans = String(n - kept);
  if (useFile) fs.writeFileSync('output.txt', ans + '\n');
  else console.log(ans);
}

solve();
