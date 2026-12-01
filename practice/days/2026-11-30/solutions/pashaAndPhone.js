const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens || tokens.length === 0 || tokens[0] === '') return;

  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const k = parseInt(tokens[ptr++], 10);

  const a = new Array(n);
  for (let i = 0; i < n; i++) {
    a[i] = parseInt(tokens[ptr++], 10);
  }

  const b = new Array(n);
  for (let i = 0; i < n; i++) {
    b[i] = parseInt(tokens[ptr++], 10);
  }

  const MOD = 1000000007;
  let totalWays = 1;

  for (let i = 0; i < n; i++) {
    const Ai = a[i];
    const Bi = b[i];

    const minVal = Ai;
    const maxVal = Ai + k - 1;

    let low = 0;
    let high = 0;

    let currentPowerOf10 = 1;
    for (let j = 1; j < k; j++) {
      currentPowerOf10 *= 10;
    }

    if (minVal % currentPowerOf10 !== 0) {
      low = (Math.floor(minVal / currentPowerOf10) * currentPowerOf10) + currentPowerOf10;
    } else {
      low = minVal;
    }

    high = Math.floor(maxVal / currentPowerOf10) * currentPowerOf10 + (currentPowerOf10 - 1);

    low = Math.max(low, minVal);
    high = Math.min(high, maxVal);

    let countWithB = 0;
    if (low <= high) {
      if (Bi === 0) {
        countWithB = Math.floor(high / currentPowerOf10) - Math.floor((low - 1) / currentPowerOf10);
      } else {
        let firstMatch = -1;
        let lastMatch = -1;

        let startSearch = low;
        if (startSearch % currentPowerOf10 === Bi) {
          firstMatch = startSearch;
        } else {
          const remainder = startSearch % currentPowerOf10;
          if (remainder < Bi) {
            firstMatch = startSearch + (Bi - remainder);
          } else {
            firstMatch = startSearch + (currentPowerOf10 - remainder + Bi);
          }
        }

        let endSearch = high;
        if (endSearch % currentPowerOf10 === Bi) {
          lastMatch = endSearch;
        } else {
          const remainder = endSearch % currentPowerOf10;
          if (remainder > Bi) {
            lastMatch = endSearch - (remainder - Bi);
          } else {
            lastMatch = endSearch - (remainder + currentPowerOf10 - Bi);
          }
        }

        if (firstMatch <= lastMatch) {
          countWithB = Math.floor((lastMatch - firstMatch) / currentPowerOf10) + 1;
        }
      }
    }

    let totalCount = 0;
    if (Bi === 0) {
      totalCount = Math.floor(maxVal / currentPowerOf10) - Math.floor((minVal - 1) / currentPowerOf10);
    } else {
      let firstMatch = -1;
      let lastMatch = -1;

      let startSearch = minVal;
      if (startSearch % currentPowerOf10 === Bi) {
        firstMatch = startSearch;
      } else {
        const remainder = startSearch % currentPowerOf10;
        if (remainder < Bi) {
          firstMatch = startSearch + (Bi - remainder);
        } else {
          firstMatch = startSearch + (currentPowerOf10 - remainder + Bi);
        }
      }

      let endSearch = maxVal;
      if (endSearch % currentPowerOf10 === Bi) {
        lastMatch = endSearch;
      } else {
        const remainder = endSearch % currentPowerOf10;
        if (remainder > Bi) {
          lastMatch = endSearch - (remainder - Bi);
        } else {
          lastMatch = endSearch - (remainder + currentPowerOf10 - Bi);
        }
      }

      if (firstMatch <= lastMatch) {
        totalCount = Math.floor((lastMatch - firstMatch) / currentPowerOf10) + 1;
      }
    }

    let ways = 0;
    if (Bi === 0) {
      ways = countWithB * 10 - countWithB;
      if (k === 1) {
        if (minVal <= 0 && 0 <= maxVal) {
            ways = 1;
        } else {
            ways = 0;
        }
      } else if (minVal === 0 && maxVal === 0) {
          ways = 1;
      }
      else {
          ways = countWithB * 10 - countWithB;
      }

      if (Bi === 0) {

          let validRangeCount = 0;
          let firstCandidate = minVal;
          const modValue = Math.pow(10, k);

          if (firstCandidate % modValue === Bi) {
            validRangeCount = 1;
          }

          if (firstCandidate % modValue < Bi) {
            firstCandidate += (Bi - firstCandidate % modValue);
          } else if (firstCandidate % modValue > Bi) {
            firstCandidate += (modValue - firstCandidate % modValue + Bi);
          }

          if (firstCandidate > maxVal) {

            ways = 0;
          } else {

            const numCount = Math.floor((maxVal - firstCandidate) / modValue) + 1;

            ways = numCount;
          }
      }
    } else {
      ways = countWithB;
    }

    totalWays = (totalWays * ways) % MOD;
  }

  const out = [];
  out.push(totalWays);
  console.log(out.join('\n'));
}

solve();
