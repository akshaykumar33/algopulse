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

    // Calculate low
    let currentPowerOf10 = 1;
    for (let j = 1; j < k; j++) {
      currentPowerOf10 *= 10;
    }

    if (minVal % currentPowerOf10 !== 0) {
      low = (Math.floor(minVal / currentPowerOf10) * currentPowerOf10) + currentPowerOf10;
    } else {
      low = minVal;
    }

    // Calculate high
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

        // Find first number x >= low such that x % currentPowerOf10 = Bi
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

        // Find last number x <= high such that x % currentPowerOf10 = Bi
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
      if (k === 1) { // Special case for k=1, 0 can appear
        if (minVal <= 0 && 0 <= maxVal) { // 0 itself must be counted for Bi=0
            ways = 1; 
        } else { // 0 doesn't fall in range, so it's impossible to have Bi=0
            ways = 0;
        }
      } else if (minVal === 0 && maxVal === 0) { // If only 0 is possible, it matches Bi=0
          ways = 1; 
      }
      else { // k > 1
          ways = countWithB * 10 - countWithB; // (10 ways for each valid 'prefix' excluding 0, plus 00..0 for Bi=0)
      }

      // Correct for Bi=0 logic
      if (Bi === 0) {
          // numbers that are valid for currentPowerOf10 range (10 digits from 0 to 9)
          // countWithB is the number of 'prefixes' for which the last digit is 0
          // For each prefix, we can choose 0-9, so 10 choices for the last digit.
          // But we want Bi=0. So if the last digit is not 0, it contributes to non-Bi=0 choices.
          // Total numbers whose prefix falls in range [low, high] with last digit 0 = countWithB
          // Total numbers whose prefix falls in range [minVal, maxVal] = totalCount * 10

          // Let's re-think Bi=0
          // For each prefix, if it ends with 0, it contributes to Bi=0 count.
          // If it ends with anything else (1-9), it contributes to non-Bi=0 count.
          // So total options for this specific position in 'a' are 10. (e.g., 00..0 to 90..0)
          // countWithB is the number of prefixes that result in Bi=0.
          // totalCount is the number of prefixes that result in any Bi.
          
          // Count numbers x in [minVal, maxVal] such that x % 10^k = Bi
          let validRangeCount = 0;
          let firstCandidate = minVal;
          const modValue = Math.pow(10, k);

          if (firstCandidate % modValue === Bi) {
            validRangeCount = 1;
          }
          // Adjust firstCandidate to be the smallest number >= minVal ending with Bi
          if (firstCandidate % modValue < Bi) {
            firstCandidate += (Bi - firstCandidate % modValue);
          } else if (firstCandidate % modValue > Bi) {
            firstCandidate += (modValue - firstCandidate % modValue + Bi);
          }

          if (firstCandidate > maxVal) {
            // No number in range [minVal, maxVal] ends with Bi
            ways = 0;
          } else {
            // firstCandidate is the smallest number >= minVal ending with Bi
            // now find how many numbers ending with Bi are in [firstCandidate, maxVal]
            const numCount = Math.floor((maxVal - firstCandidate) / modValue) + 1;

            ways = numCount;
          }
      }
    } else {
      ways = countWithB; // countWithB calculated correctly for Bi != 0
    }
    
    totalWays = (totalWays * ways) % MOD;
  }

  const out = [];
  out.push(totalWays);
  console.log(out.join('\n'));
}

solve();
