const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAX_NODES = 65000;
const ch0 = new Int32Array(MAX_NODES);
const ch1 = new Int32Array(MAX_NODES);
const cnt = new Int32Array(MAX_NODES);
const curPtr = new Int32Array(2005);

function transform(b, n) {
  let nodeCnt = 1;
  ch0[0] = 0;
  ch1[0] = 0;
  cnt[0] = 0;

  let maxVal = 0;
  for (let i = 0; i < n; i++) {
    if (b[i] > maxVal) maxVal = b[i];
  }
  let topBit = 0;
  while (maxVal > 0 && (1 << (topBit + 1)) <= maxVal) topBit++;

  for (let i = 0; i < n; i++) {
    const val = b[i];
    let u = 0;
    cnt[u]++;
    for (let bit = topBit; bit >= 0; bit--) {
      if ((val >>> bit) & 1) {
        let nxt = ch1[u];
        if (nxt === 0) {
          nxt = nodeCnt++;
          ch0[nxt] = 0;
          ch1[nxt] = 0;
          cnt[nxt] = 0;
          ch1[u] = nxt;
        }
        u = nxt;
      } else {
        let nxt = ch0[u];
        if (nxt === 0) {
          nxt = nodeCnt++;
          ch0[nxt] = 0;
          ch1[nxt] = 0;
          cnt[nxt] = 0;
          ch0[u] = nxt;
        }
        u = nxt;
      }
      cnt[u]++;
    }
  }

  for (let i = 0; i < n; i++) curPtr[i] = 0;
  let k = n;
  let lim = 0;

  for (let bit = topBit; bit >= 0; bit--) {
    let same = 0;
    for (let i = 0; i < n; i++) {
      const u = curPtr[i];
      if (u === -1) continue;
      const d = (b[i] >>> bit) & 1;
      const nxt = d ? ch1[u] : ch0[u];
      if (nxt !== 0) same += cnt[nxt];
    }
    const cnt0 = (same - n) / 2;
    if (cnt0 >= k) {
      for (let i = 0; i < n; i++) {
        const u = curPtr[i];
        if (u === -1) continue;
        const d = (b[i] >>> bit) & 1;
        const nxt = d ? ch1[u] : ch0[u];
        curPtr[i] = nxt === 0 ? -1 : nxt;
      }
    } else {
      k -= cnt0;
      lim |= 1 << bit;
      for (let i = 0; i < n; i++) {
        const u = curPtr[i];
        if (u === -1) continue;
        const d = (b[i] >>> bit) & 1;
        const nxt = d ? ch0[u] : ch1[u];
        curPtr[i] = nxt === 0 ? -1 : nxt;
      }
    }
  }

  const collected = [];
  const stackNode = new Int32Array(32);
  const stackBit = new Int32Array(32);
  const stackVal = new Int32Array(32);
  const stackAny = new Int32Array(32);

  for (let i = 0; i < n; i++) {
    const ai = b[i];
    let sp = 0;
    stackNode[sp] = 0;
    stackBit[sp] = topBit;
    stackVal[sp] = 0;
    stackAny[sp] = 0;
    sp++;

    while (sp > 0) {
      sp--;
      const u = stackNode[sp];
      const bit = stackBit[sp];
      const v = stackVal[sp];
      const any = stackAny[sp];
      if (bit < 0) {
        if (v < lim) {
          const c = cnt[u];
          for (let j = 0; j < c; j++) collected.push(v);
        }
        continue;
      }
      const d = (ai >>> bit) & 1;
      const lb = (lim >>> bit) & 1;
      const n0 = d ? ch1[u] : ch0[u];
      const n1 = d ? ch0[u] : ch1[u];

      if (any) {
        if (n0 !== 0) {
          stackNode[sp] = n0;
          stackBit[sp] = bit - 1;
          stackVal[sp] = v;
          stackAny[sp] = 1;
          sp++;
        }
        if (n1 !== 0) {
          stackNode[sp] = n1;
          stackBit[sp] = bit - 1;
          stackVal[sp] = v | (1 << bit);
          stackAny[sp] = 1;
          sp++;
        }
      } else if (lb === 1) {
        if (n0 !== 0) {
          stackNode[sp] = n0;
          stackBit[sp] = bit - 1;
          stackVal[sp] = v;
          stackAny[sp] = 1;
          sp++;
        }
        if (n1 !== 0) {
          stackNode[sp] = n1;
          stackBit[sp] = bit - 1;
          stackVal[sp] = v | (1 << bit);
          stackAny[sp] = 0;
          sp++;
        }
      } else {
        if (n0 !== 0) {
          stackNode[sp] = n0;
          stackBit[sp] = bit - 1;
          stackVal[sp] = v;
          stackAny[sp] = 0;
          sp++;
        }
      }
    }
  }

  collected.sort((x, y) => x - y);
  const res = new Int32Array(n);
  let idx = 0;
  for (let i = n; i < collected.length && idx < n; i += 2) {
    res[idx++] = collected[i];
  }
  while (idx < n) res[idx++] = lim;
  return res;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const q = readInt();
    let cur = new Int32Array(n);
    for (let i = 0; i < n; i++) cur[i] = readInt();
    cur.sort();

    const seen = new Map();
    const ans = [];
    let cycleStart = -1;
    let cycleLen = 1;

    for (let s = 0; ; s++) {
      const key = cur.join(',');
      if (seen.has(key)) {
        cycleStart = seen.get(key);
        cycleLen = s - cycleStart;
        break;
      }
      seen.set(key, s);
      ans.push(cur[n - 1] - cur[0]);
      if (cur[n - 1] === 0) {
        cycleStart = s;
        cycleLen = 1;
        break;
      }
      cur = transform(cur, n);
    }

    for (let i = 0; i < q; i++) {
      const x = readInt();
      if (x < ans.length) {
        print(ans[x]);
      } else {
        print(ans[cycleStart + ((x - cycleStart) % cycleLen)]);
      }
    }
  }
}

solve();
printAll();
