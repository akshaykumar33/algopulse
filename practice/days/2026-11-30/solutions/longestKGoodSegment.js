const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens || tokens.length === 0 || tokens[0] === '') return;

  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const k = parseInt(tokens[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    a[i] = parseInt(tokens[ptr++], 10);
  }

  const freq = new Int32Array(1000001);
  let distinct = 0;
  let maxLen = 0;
  let ansL = 1;
  let ansR = 1;
  let l = 0;

  for (let r = 0; r < n; r++) {
    const vr = a[r];
    if (freq[vr] === 0) distinct++;
    freq[vr]++;

    while (distinct > k) {
      const vl = a[l];
      freq[vl]--;
      if (freq[vl] === 0) distinct--;
      l++;
    }

    const curLen = r - l + 1;
    if (curLen > maxLen) {
      maxLen = curLen;
      ansL = l + 1;
      ansR = r + 1;
    }
  }

  console.log(`${ansL} ${ansR}`);
}

solve();
