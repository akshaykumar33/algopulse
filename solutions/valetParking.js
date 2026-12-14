const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  const readInt = () => {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    if (ptr >= len) return 0;
    let res = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      res = res * 10 + (c - 48);
      ptr++;
    }
    return res;
  };

  while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
  if (ptr >= len) return;

  const n = readInt();
  const arrival = new Int32Array(n);
  const park = new Int32Array(n);
  const wait = new Int32Array(n);
  const tip = new Int32Array(n);

  for (let i = 0; i < n; i++) arrival[i] = readInt();
  let maxX = 0;
  for (let i = 0; i < n; i++) {
    park[i] = readInt();
    if (park[i] > maxX) maxX = park[i];
  }
  let maxStart = 0;
  let maxFinish = 0;
  for (let i = 0; i < n; i++) {
    wait[i] = readInt();
    const s = arrival[i] + wait[i];
    if (s > maxStart) maxStart = s;
    const f = s + park[i];
    if (f > maxFinish) maxFinish = f;
  }
  for (let i = 0; i < n; i++) tip[i] = readInt();

  const addHead = new Int32Array(maxStart + 2).fill(-1);
  const addNext = new Int32Array(n);
  const remHead = new Int32Array(maxStart + 2).fill(-1);
  const remNext = new Int32Array(n);

  for (let i = 0; i < n; i++) {
    const s = arrival[i];
    const e = s + wait[i] + 1;
    addNext[i] = addHead[s];
    addHead[s] = i;
    remNext[i] = remHead[e];
    remHead[e] = i;
  }

  const heaps = new Array(maxX + 1);
  for (let x = 0; x <= maxX; x++) heaps[x] = [];
  const dead = new Uint8Array(n);
  const inAct = new Uint8Array(maxX + 1);
  const active = [];

  const heapPush = (h, id) => {
    let idx = h.length;
    h.push(id);
    const val = tip[id];
    while (idx > 0) {
      const p = (idx - 1) >> 1;
      if (tip[h[p]] >= val) break;
      h[idx] = h[p];
      idx = p;
    }
    h[idx] = id;
  };

  const heapPop = (h) => {
    const last = h.pop();
    if (h.length > 0) {
      const val = tip[last];
      let idx = 0;
      const half = h.length >> 1;
      while (idx < half) {
        let ch = (idx << 1) + 1;
        if (ch + 1 < h.length && tip[h[ch + 1]] > tip[h[ch]]) ch++;
        if (tip[h[ch]] <= val) break;
        h[idx] = h[ch];
        idx = ch;
      }
      h[idx] = last;
    }
  };

  const dp = new Float64Array(maxFinish + 2);
  for (let t = 1; t <= maxStart; t++) {
    if (dp[t - 1] > dp[t]) dp[t] = dp[t - 1];
    for (let i = remHead[t]; i !== -1; i = remNext[i]) {
      dead[i] = 1;
    }
    for (let i = addHead[t]; i !== -1; i = addNext[i]) {
      const x = park[i];
      heapPush(heaps[x], i);
      if (!inAct[x]) {
        inAct[x] = 1;
        active.push(x);
      }
    }
    const base = dp[t];
    for (let idx = active.length - 1; idx >= 0; idx--) {
      const x = active[idx];
      const h = heaps[x];
      while (h.length > 0 && dead[h[0]]) heapPop(h);
      if (h.length === 0) {
        inAct[x] = 0;
        const last = active.pop();
        if (idx < active.length) active[idx] = last;
      } else {
        const cand = base + tip[h[0]];
        if (cand > dp[t + x]) dp[t + x] = cand;
      }
    }
  }

  for (let t = maxStart + 1; t <= maxFinish; t++) {
    if (dp[t - 1] > dp[t]) dp[t] = dp[t - 1];
  }

  console.log(dp[maxFinish]);
}

solve();
