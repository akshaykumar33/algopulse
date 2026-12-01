const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens || tokens.length === 0 || tokens[0] === '') return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];

  for (let tc = 0; tc < t; tc++) {
    const s = tokens[ptr++];
    let totalOnes = 0;
    for (let i = 0; i < s.length; i++) {
      if (s.charCodeAt(i) === 49) totalOnes++;
    }

    if (totalOnes === 0) {
      out.push(0);
      continue;
    }

    let curZeros = 0;
    for (let i = 0; i < totalOnes; i++) {
      if (s.charCodeAt(i) === 48) curZeros++;
    }

    let minZeros = curZeros;
    for (let i = totalOnes; i < s.length; i++) {
      if (s.charCodeAt(i) === 48) curZeros++;
      if (s.charCodeAt(i - totalOnes) === 48) curZeros--;
      if (curZeros < minZeros) minZeros = curZeros;
    }

    out.push(minZeros);
  }

  console.log(out.join('\n'));
}

solve();
