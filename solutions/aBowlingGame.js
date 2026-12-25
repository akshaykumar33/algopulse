const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readLine = () => data[idx++];
const readInt = () => parseInt(readLine(), 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const cache = new Map();

function getGrundy(k, maxL) {
  let entry = cache.get(k);
  if (entry && entry.length > maxL) return entry;
  const g = new Int32Array(maxL + 1);
  const seen = new Int32Array(maxL + 2);
  let stamp = 0;
  for (let len = 1; len <= maxL; len++) {
    stamp++;
    const cLim = k < len ? k : len;
    for (let c = 1; c <= cLim; c++) {
      const rem = len - c;
      for (let i = 0; i <= rem; i++) {
        const val = g[i] ^ g[rem - i];
        if (val <= maxL + 1) seen[val] = stamp;
      }
    }
    let m = 0;
    while (seen[m] === stamp) m++;
    g[len] = m;
  }
  cache.set(k, g);
  return g;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const s = readLine();
    const runs = [];
    let maxL = 0;
    for (let i = 0; i < n; ) {
      if (s[i] === '1') {
        let j = i;
        while (j < n && s[j] === '1') j++;
        const len = j - i;
        runs.push([i, len]);
        if (len > maxL) maxL = len;
        i = j;
      } else {
        i++;
      }
    }
    const g = getGrundy(k, maxL);
    let total = 0;
    for (let i = 0; i < runs.length; i++) total ^= g[runs[i][1]];
    if (total === 0) {
      print('Johnny wins');
      print('');
      continue;
    }
    let chosenStart = -1;
    let chosenLen = 0;
    outer: for (let c = Math.min(k, maxL); c >= 1; c--) {
      for (let r = 0; r < runs.length; r++) {
        const start = runs[r][0];
        const len = runs[r][1];
        if (len < c) continue;
        const base = total ^ g[len];
        const rem = len - c;
        for (let i = 0; i <= rem; i++) {
          if ((base ^ g[i] ^ g[rem - i]) === 0) {
            chosenStart = start + i;
            chosenLen = c;
            break outer;
          }
        }
      }
    }
    const res = s.slice(0, chosenStart) + '0'.repeat(chosenLen) + s.slice(chosenStart + chosenLen);
    print('Mary wins');
    print(res);
    print('');
  }
}

solve();
printAll();
