const fs = require('fs');

function solve() {
  let content = '';
  try {
    content = fs.readFileSync('input.txt', 'utf-8');
  } catch {
    content = fs.readFileSync(0, 'utf-8');
  }

  const tokens = content.trim().split(/\s+/);
  if (!tokens || tokens.length === 0 || tokens[0] === '') return;
  let ptr = 0;

  const m = parseInt(tokens[ptr++], 10);
  const k = parseInt(tokens[ptr++], 10);
  const isFav = new Uint8Array(m + 1);
  for (let i = 0; i < k; i++) {
    const id = parseInt(tokens[ptr++], 10);
    isFav[id] = 1;
  }

  const n = parseInt(tokens[ptr++], 10);
  const minVal = new Int32Array(n);
  const maxVal = new Int32Array(n);

  for (let i = 0; i < n; i++) {
    const movieName = tokens[ptr++];
    const d = parseInt(tokens[ptr++], 10);
    let favCount = 0;
    let nonFavCount = 0;
    let zeros = 0;

    for (let j = 0; j < d; j++) {
      const actorId = parseInt(tokens[ptr++], 10);
      if (actorId === 0) {
        zeros++;
      } else if (isFav[actorId]) {
        favCount++;
      } else {
        nonFavCount++;
      }
    }

    const availNonFav = (m - k) - nonFavCount;
    const mustBeFav = zeros > availNonFav ? zeros - availNonFav : 0;
    minVal[i] = favCount + mustBeFav;

    const availFav = k - favCount;
    const canBeFav = zeros < availFav ? zeros : availFav;
    maxVal[i] = favCount + canBeFav;
  }

  const out = [];
  for (let i = 0; i < n; i++) {
    let canBeBest = true;
    let surelyBest = true;

    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      if (maxVal[i] < minVal[j]) {
        canBeBest = false;
      }
      if (minVal[i] < maxVal[j]) {
        surelyBest = false;
      }
    }

    if (surelyBest) {
      out.push(0);
    } else if (!canBeBest) {
      out.push(1);
    } else {
      out.push(2);
    }
  }

  const resultStr = out.join('\n');
  try {
    fs.writeFileSync('output.txt', resultStr + '\n');
  } catch {}
  console.log(resultStr);
}

solve();
