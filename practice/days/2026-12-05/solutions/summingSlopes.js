const fs = require('fs');

const MAX_LEN = 22;
const SZ = 300;
const ucnt = Array(MAX_LEN * SZ).fill(0n);
const usum = Array(MAX_LEN * SZ).fill(0n);

for (let st = 0; st < 3; st++) {
  for (let d1 = 0; d1 < 10; d1++) {
    for (let d2 = 0; d2 < 10; d2++) {
      ucnt[st * 100 + d1 * 10 + d2] = 1n;
    }
  }
}

for (let rem = 1; rem < MAX_LEN; rem++) {
  const base = rem * SZ;
  const pbase = (rem - 1) * SZ;
  for (let st = 0; st < 3; st++) {
    for (let d1 = 0; d1 < 10; d1++) {
      for (let d2 = 0; d2 < 10; d2++) {
        let tc = 0n;
        let ts = 0n;
        for (let d = 0; d < 10; d++) {
          let nst = st;
          let nd1 = d1;
          let nd2 = d2;
          let add = 0;
          if (st === 0) {
            if (d > 0) {
              nst = 1;
              nd2 = d;
            }
          } else if (st === 1) {
            nst = 2;
            nd1 = d2;
            nd2 = d;
          } else {
            if ((d2 > d1 && d2 > d) || (d2 < d1 && d2 < d)) add = 1;
            nd1 = d2;
            nd2 = d;
          }
          const pi = pbase + nst * 100 + nd1 * 10 + nd2;
          const c = ucnt[pi];
          tc += c;
          ts += usum[pi];
          if (add) ts += c;
        }
        const idx = base + st * 100 + d1 * 10 + d2;
        ucnt[idx] = tc;
        usum[idx] = ts;
      }
    }
  }
}

function upTo(numStr) {
  const len = numStr.length;
  if (len <= 2) return 0n;
  let ts = 0n;
  let tightSlopes = 0n;
  let st = 0;
  let d1 = 0;
  let d2 = 0;
  for (let pos = 0; pos < len; pos++) {
    const lim = numStr.charCodeAt(pos) - 48;
    const pbase = (len - 1 - pos) * SZ;
    for (let d = 0; d < lim; d++) {
      let nst = st;
      let nd1 = d1;
      let nd2 = d2;
      let add = 0;
      if (st === 0) {
        if (d > 0) {
          nst = 1;
          nd2 = d;
        }
      } else if (st === 1) {
        nst = 2;
        nd1 = d2;
        nd2 = d;
      } else {
        if ((d2 > d1 && d2 > d) || (d2 < d1 && d2 < d)) add = 1;
        nd1 = d2;
        nd2 = d;
      }
      const pi = pbase + nst * 100 + nd1 * 10 + nd2;
      const c = ucnt[pi];
      ts += usum[pi];
      const pref = add ? tightSlopes + 1n : tightSlopes;
      if (pref > 0n) ts += pref * c;
    }
    if (st === 0) {
      if (lim > 0) {
        st = 1;
        d2 = lim;
      }
    } else if (st === 1) {
      st = 2;
      d1 = d2;
      d2 = lim;
    } else {
      if ((d2 > d1 && d2 > lim) || (d2 < d1 && d2 < lim)) tightSlopes += 1n;
      d1 = d2;
      d2 = lim;
    }
  }
  return ts + tightSlopes;
}

function decOne(s) {
  const arr = s.split('');
  let i = arr.length - 1;
  while (i >= 0 && arr[i] === '0') {
    arr[i] = '9';
    i--;
  }
  if (i >= 0) arr[i] = String.fromCharCode(arr[i].charCodeAt(0) - 1);
  let k = 0;
  while (k < arr.length - 1 && arr[k] === '0') k++;
  return arr.slice(k).join('');
}

function solve() {
  const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!toks[0]) return;
  let ptr = 0;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const aStr = toks[ptr++];
    const bStr = toks[ptr++];
    const ans = upTo(bStr) - (aStr === '0' || aStr === '1' ? 0n : upTo(decOne(aStr)));
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
