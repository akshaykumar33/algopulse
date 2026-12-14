const fs = require('fs');

function solve() {
  const stdinData = fs.readFileSync(0, 'utf-8');
  const useFile = !stdinData.trim() && fs.existsSync('input.txt');
  const raw = (useFile ? fs.readFileSync('input.txt', 'utf-8') : stdinData).trim().split(/\s+/);
  if (!raw[0]) return;
  let ptr = 0;
  const n = parseInt(raw[ptr++], 10);
  const x = parseInt(raw[ptr++], 10);
  const w = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    const c = parseInt(raw[ptr++], 10);
    w[i] = c * (n - i);
  }
  w.sort();

  let used = 0;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    if (used + w[i] <= x) {
      used += w[i];
      ans++;
    } else {
      break;
    }
  }

  const out = String(ans);
  if (useFile) fs.writeFileSync('output.txt', out + '\n');
  else console.log(out);
}

solve();
