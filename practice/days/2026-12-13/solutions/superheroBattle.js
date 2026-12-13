const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  let ptr = 0;
  const HStr = tokens[ptr++];
  const H = BigInt(HStr);
  const HNum = Number(HStr);
  const n = parseInt(tokens[ptr++], 10);
  const d = new Int32Array(n);
  let pref = 0;
  let minPref = 0;
  for (let i = 0; i < n; i++) {
    const v = parseInt(tokens[ptr++], 10);
    d[i] = v;
    pref += v;
    if (pref < minPref) minPref = pref;
    if (HNum + pref <= 0) {
      console.log(i + 1);
      return;
    }
  }
  if (pref >= 0) {
    console.log(-1);
    return;
  }
  const drop = BigInt(-pref);
  const minDrop = BigInt(minPref);
  const k = (H + minDrop + drop - 1n) / drop;
  let rem = Number(H - k * drop);
  for (let i = 0; i < n; i++) {
    rem += d[i];
    if (rem <= 0) {
      console.log((k * BigInt(n) + BigInt(i + 1)).toString());
      return;
    }
  }
}

solve();
