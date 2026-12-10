const fs = require('fs');

const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function heapPush(heap, size, val) {
  let i = size;
  heap[i] = val;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (heap[p] <= heap[i]) break;
    const tmp = heap[p];
    heap[p] = heap[i];
    heap[i] = tmp;
    i = p;
  }
  return size + 1;
}

function heapPop(heap, size) {
  const top = heap[0];
  const last = heap[size - 1];
  const nSize = size - 1;
  if (nSize > 0) {
    let i = 0;
    heap[0] = last;
    while (true) {
      let best = i;
      const l = (i << 1) + 1;
      const r = l + 1;
      if (l < nSize && heap[l] < heap[best]) best = l;
      if (r < nSize && heap[r] < heap[best]) best = r;
      if (best === i) break;
      const tmp = heap[i];
      heap[i] = heap[best];
      heap[best] = tmp;
      i = best;
    }
  }
  return [top, nSize];
}

function solve() {
  const t = nextInt();
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const k = nextInt();
    const raw = new Int32Array(n);
    for (let i = 0; i < n; i++) raw[i] = nextInt();
    raw.sort();

    const m = Math.floor(n / k);
    const vals = [];
    const cnt = [];
    let maxF = 0;
    for (let i = 0; i < n; ) {
      let j = i;
      while (j < n && raw[j] === raw[i]) j++;
      const c = j - i;
      if (c > maxF) maxF = c;
      vals.push(raw[i]);
      cnt.push(c);
      i = j;
    }

    if (maxF > m) {
      print('-1');
      continue;
    }

    const uCount = vals.length;
    const byFreq = Array.from({ length: m + 1 }, () => []);
    const heap = new Int32Array(uCount + 5);
    let hSize = 0;
    for (let u = 0; u < uCount; u++) {
      byFreq[cnt[u]].push(u);
      hSize = heapPush(heap, hSize, u);
    }

    const usedInBlock = new Int32Array(uCount).fill(-1);
    const ans = [];
    const reinsert = [];

    for (let b = 0; b < m; b++) {
      const rem = m - b;
      const block = [];
      const list = byFreq[rem];
      for (let i = 0; i < list.length; i++) {
        const u = list[i];
        if (cnt[u] === rem && usedInBlock[u] !== b) {
          usedInBlock[u] = b;
          block.push(u);
          cnt[u]--;
          if (cnt[u] > 0) byFreq[cnt[u]].push(u);
        }
      }

      while (block.length < k) {
        const res = heapPop(heap, hSize);
        const u = res[0];
        hSize = res[1];
        if (cnt[u] === 0) continue;
        if (usedInBlock[u] === b) {
          reinsert.push(u);
          continue;
        }
        usedInBlock[u] = b;
        block.push(u);
        cnt[u]--;
        if (cnt[u] > 0) {
          byFreq[cnt[u]].push(u);
          reinsert.push(u);
        }
      }

      for (let i = 0; i < reinsert.length; i++) {
        hSize = heapPush(heap, hSize, reinsert[i]);
      }
      reinsert.length = 0;

      block.sort((x, y) => x - y);
      for (let i = 0; i < k; i++) {
        ans.push(vals[block[i]]);
      }
    }

    print(ans.join(' '));
  }
}

solve();
printAll();
