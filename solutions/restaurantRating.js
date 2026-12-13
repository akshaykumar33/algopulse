const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function readInt() {
  return parseInt(tokens[ptr++], 10);
}

const output = [];

function solve() {
  if (ptr >= tokens.length) return;
  const n = readInt();
  const minH = new Int32Array(n + 2);
  const maxH = new Int32Array(n + 2);
  let minSz = 0;
  let maxSz = 0;
  let count = 0;

  function minPush(val) {
    let i = minSz++;
    minH[i] = val;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (minH[p] <= minH[i]) break;
      const tmp = minH[p];
      minH[p] = minH[i];
      minH[i] = tmp;
      i = p;
    }
  }

  function minPop() {
    const top = minH[0];
    minSz--;
    if (minSz > 0) {
      minH[0] = minH[minSz];
      let i = 0;
      while (true) {
        let best = i;
        const l = (i << 1) + 1;
        const r = l + 1;
        if (l < minSz && minH[l] < minH[best]) best = l;
        if (r < minSz && minH[r] < minH[best]) best = r;
        if (best === i) break;
        const tmp = minH[i];
        minH[i] = minH[best];
        minH[best] = tmp;
        i = best;
      }
    }
    return top;
  }

  function maxPush(val) {
    let i = maxSz++;
    maxH[i] = val;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (maxH[p] >= maxH[i]) break;
      const tmp = maxH[p];
      maxH[p] = maxH[i];
      maxH[i] = tmp;
      i = p;
    }
  }

  function maxPop() {
    const top = maxH[0];
    maxSz--;
    if (maxSz > 0) {
      maxH[0] = maxH[maxSz];
      let i = 0;
      while (true) {
        let best = i;
        const l = (i << 1) + 1;
        const r = l + 1;
        if (l < maxSz && maxH[l] > maxH[best]) best = l;
        if (r < maxSz && maxH[r] > maxH[best]) best = r;
        if (best === i) break;
        const tmp = maxH[i];
        maxH[i] = maxH[best];
        maxH[best] = tmp;
        i = best;
      }
    }
    return top;
  }

  for (let i = 0; i < n; i++) {
    const type = readInt();
    if (type === 1) {
      const x = readInt();
      count++;
      if (minSz > 0 && x >= minH[0]) {
        minPush(x);
      } else {
        maxPush(x);
      }
      const need = (count / 3) | 0;
      while (minSz < need) {
        minPush(maxPop());
      }
      while (minSz > need) {
        maxPush(minPop());
      }
    } else {
      if (minSz === 0) {
        output.push('No reviews yet');
      } else {
        output.push(minH[0]);
      }
    }
  }
}

solve();
console.log(output.join('\n'));
