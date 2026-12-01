const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf-8');
  let pos = 0;

  function nextInt() {
    while (pos < input.length && input.charCodeAt(pos) <= 32) {
      pos++;
    }
    if (pos >= input.length) return null;
    let res = 0;
    while (pos < input.length && input.charCodeAt(pos) > 32) {
      res = res * 10 + (input.charCodeAt(pos) - 48);
      pos++;
    }
    return res;
  }

  const t = nextInt();
  if (t === null) return;

  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const bitCount = new Int32Array(31);

    for (let i = 0; i < n; i++) {
      const val = nextInt();
      for (let b = 0; b <= 30; b++) {
        if ((val & (1 << b)) !== 0) {
          bitCount[b]++;
        }
      }
    }

    let ans = 0n;
    for (let b = 0; b <= 30; b++) {
      const ones = bitCount[b];
      const zeros = n - ones;
      const minCount = ones < zeros ? ones : zeros;
      if (minCount > 0) {
        ans += BigInt(minCount) * (1n << BigInt(b));
      }
    }

    out.push(ans.toString());
  }

  console.log(out.join('\n'));
}

solve();
