const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[0], 10);
  const A = BigInt(toks[1]);
  const B = BigInt(toks[2]);
  const G = BigInt(toks[3]) % B;
  const Bn = Number(B);
  const n1 = Math.floor(n / 2);
  const n2 = n - n1;

  const cap = 1 << 21;
  const mask = cap - 1;
  const keys = new Float64Array(cap).fill(-1);
  const vals = new Int32Array(cap);

  function insertHash(key, val) {
    let idx = key & mask;
    while (keys[idx] !== -1) {
      if (keys[idx] === key) return;
      idx = (idx + 1) & mask;
    }
    keys[idx] = key;
    vals[idx] = val;
  }

  function findHash(key) {
    let idx = key & mask;
    while (keys[idx] !== -1) {
      if (keys[idx] === key) return vals[idx];
      idx = (idx + 1) & mask;
    }
    return -1;
  }

  let rCode = 0;
  function dfsR(d, rem) {
    if (d === n2 - 1) {
      let cur = Number((rem * A) % B);
      for (let dig = 0; dig < 10; dig++) {
        insertHash(cur, rCode++);
        cur += 1;
        if (cur === Bn) cur = 0;
      }
      return;
    }
    const base = (rem * A) % B;
    for (let dig = 0n; dig <= 9n; dig++) {
      let nxt = base + dig;
      if (nxt >= B) nxt -= B;
      dfsR(d + 1, nxt);
    }
  }
  if (n2 === 0) insertHash(0, 0);
  else dfsR(0, 0n);

  let powA = 1n;
  for (let i = 0; i < n2; i++) powA = (powA * A) % B;
  const powAn = Number(powA);
  const Gn = Number(G);

  let lCode = 0;
  let found = null;
  function dfsL(d, rem) {
    if (found !== null) return;
    if (n1 === 0) {
      const rMatch = findHash(Gn);
      if (rMatch !== -1) found = String(rMatch).padStart(n2, '0');
      return;
    }
    if (d === n1 - 1) {
      let curProd = Number((((rem * A) % B) * powA) % B);
      for (let dig = 0; dig < 10; dig++) {
        let rightNeed = Gn - curProd;
        if (rightNeed < 0) rightNeed += Bn;
        const rMatch = findHash(rightNeed);
        if (rMatch !== -1) {
          const s1 = String(lCode).padStart(n1, '0');
          const s2 = n2 === 0 ? '' : String(rMatch).padStart(n2, '0');
          found = s1 + s2;
          return;
        }
        lCode++;
        curProd += powAn;
        if (curProd >= Bn) curProd -= Bn;
      }
      return;
    }
    const base = (rem * A) % B;
    for (let dig = 0n; dig <= 9n; dig++) {
      let nxt = base + dig;
      if (nxt >= B) nxt -= B;
      dfsL(d + 1, nxt);
      if (found !== null) return;
    }
  }
  dfsL(0, 0n);
  console.log(found);
}

solve();
