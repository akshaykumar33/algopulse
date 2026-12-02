const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens.length === 0 || tokens[0] === '') return;
  const n = readInt();
  let bestScore = 0;
  let bestK = 1;
  let bestA = 1;
  let bestB = 0;
  const bestFace = new Map();
  const MOD = 100001;

  const checkFace = (p, q, z, idx) => {
    const key = (BigInt(p) << 30n) | BigInt(q);
    const prev = bestFace.get(key);
    if (prev !== undefined) {
      const prevZ = Math.floor(prev / MOD);
      const prevIdx = prev - prevZ * MOD;
      const cand = Math.min(p, z + prevZ);
      if (cand > bestScore) {
        bestScore = cand;
        bestK = 2;
        bestA = prevIdx;
        bestB = idx;
      }
      if (z > prevZ) {
        bestFace.set(key, z * MOD + idx);
      }
    } else {
      bestFace.set(key, z * MOD + idx);
    }
  };

  for (let i = 1; i <= n; i++) {
    let a = readInt();
    let b = readInt();
    let c = readInt();
    if (a > b) { const t = a; a = b; b = t; }
    if (b > c) { const t = b; b = c; c = t; }
    if (a > b) { const t = a; a = b; b = t; }

    if (a > bestScore) {
      bestScore = a;
      bestK = 1;
      bestA = i;
    }

    checkFace(a, b, c, i);
    if (b !== c) checkFace(a, c, b, i);
    if (a !== b) checkFace(b, c, a, i);
  }

  print(bestK);
  if (bestK === 1) {
    print(bestA);
  } else {
    print(`${bestA} ${bestB}`);
  }
}

solve();
printAll();
