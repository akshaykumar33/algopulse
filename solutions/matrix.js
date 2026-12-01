const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;

  const a = parseInt(tokens[ptr++], 10);
  const s = tokens[ptr++];
  const n = s.length;
  const digits = s.split('').map(Number);

  const freq = new Map();
  for (let i = 0; i < n; i++) {
    let currentSum = 0;
    for (let j = i; j < n; j++) {
      currentSum += digits[j];
      freq.set(currentSum, (freq.get(currentSum) || 0) + 1);
    }
  }

  let ans = 0;
  if (a === 0) {
    const countZero = freq.get(0) || 0;
    const totalSubarrays = n * (n + 1) / 2;
    ans = 2 * countZero * (totalSubarrays - countZero) + countZero * countZero;
  } else {
    for (const [sum1, count1] of freq.entries()) {
      if (sum1 !== 0 && a % sum1 === 0) {
        const sum2 = a / sum1;
        if (freq.has(sum2)) {
          ans += count1 * freq.get(sum2);
        }
      }
    }
  }

  console.log(ans);
}

solve();
