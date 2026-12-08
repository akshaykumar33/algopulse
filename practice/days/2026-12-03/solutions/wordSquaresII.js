var wordSquares = function(words) {
  const sorted = words.slice().sort();
  const n = sorted.length;
  const res = [];
  for (let a = 0; a < n; a++) {
    const top = sorted[a];
    for (let b = 0; b < n; b++) {
      if (b === a) continue;
      const left = sorted[b];
      if (top[0] !== left[0]) continue;
      for (let c = 0; c < n; c++) {
        if (c === a || c === b) continue;
        const right = sorted[c];
        if (top[3] !== right[0]) continue;
        for (let d = 0; d < n; d++) {
          if (d === a || d === b || d === c) continue;
          const bot = sorted[d];
          if (bot[0] === left[3] && bot[3] === right[3]) {
            res.push([top, left, right, bot]);
          }
        }
      }
    }
  }
  return res;
};
