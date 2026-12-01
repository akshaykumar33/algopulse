const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);

  const days = [];
  const heights = [];
  for (let i = 0; i < m; i++) {
    days.push(parseInt(tokens[ptr++], 10));
    heights.push(parseInt(tokens[ptr++], 10));
  }

  let maxPossibleHeight = 0;

  // Before the first note
  if (m > 0) {
    maxPossibleHeight = Math.max(maxPossibleHeight, heights[0] + days[0] - 1);
  }

  // Between notes
  for (let i = 0; i < m - 1; i++) {
    const d1 = days[i];
    const h1 = heights[i];
    const d2 = days[i + 1];
    const h2 = heights[i + 1];

    const dayDiff = d2 - d1;
    const heightDiff = Math.abs(h2 - h1);

    if (heightDiff > dayDiff) {
      console.log('IMPOSSIBLE');
      return;
    }

    const remainingDiff = dayDiff - heightDiff;
    const maxBetween = Math.max(h1, h2) + Math.floor(remainingDiff / 2);
    maxPossibleHeight = Math.max(maxPossibleHeight, maxBetween);
  }

  // After the last note
  if (m > 0) {
    maxPossibleHeight = Math.max(maxPossibleHeight, heights[m - 1] + (n - days[m - 1]));
  }

  console.log(maxPossibleHeight);
}

solve();
