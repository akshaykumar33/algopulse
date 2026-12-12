const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let ptr = 0;
const len = buf.length;

function readInt() {
  while (ptr < len && buf.charCodeAt(ptr) <= 32) ptr++;
  let neg = false;
  if (ptr < len && buf.charCodeAt(ptr) === 45) {
    neg = true;
    ptr++;
  }
  let res = 0;
  while (ptr < len) {
    const c = buf.charCodeAt(ptr);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    ptr++;
  }
  return neg ? -res : res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  let seed = 987654321;
  const rng = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed;
  };
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const grid = new Uint8Array(n * n);
    for (let i = 0; i < k; i++) {
      const r = readInt() - 1;
      const c = readInt() - 1;
      grid[r * n + c] = 1;
    }
    const rowSeg = new Int32Array(n * n);
    const d1Seg = new Int32Array(n * n);
    const d2Seg = new Int32Array(n * n);
    let rId = 0;
    for (let r = 0; r < n; r++) {
      let cur = -1;
      for (let c = 0; c < n; c++) {
        const idx = r * n + c;
        if (grid[idx]) cur = -1;
        else {
          if (cur === -1) cur = rId++;
          rowSeg[idx] = cur;
        }
      }
    }
    let d1Id = 0;
    for (let d = -(n - 1); d <= n - 1; d++) {
      let cur = -1;
      const rs = d > 0 ? d : 0;
      const re = n - 1 + d < n - 1 ? n - 1 + d : n - 1;
      for (let r = rs; r <= re; r++) {
        const idx = r * n + (r - d);
        if (grid[idx]) cur = -1;
        else {
          if (cur === -1) cur = d1Id++;
          d1Seg[idx] = cur;
        }
      }
    }
    let d2Id = 0;
    for (let s = 0; s <= 2 * (n - 1); s++) {
      let cur = -1;
      const rs = s - (n - 1) > 0 ? s - (n - 1) : 0;
      const re = s < n - 1 ? s : n - 1;
      for (let r = rs; r <= re; r++) {
        const idx = r * n + (s - r);
        if (grid[idx]) cur = -1;
        else {
          if (cur === -1) cur = d2Id++;
          d2Seg[idx] = cur;
        }
      }
    }
    const avail = Array.from({ length: n }, () => []);
    for (let c = 0; c < n; c++) {
      for (let r = 0; r < n; r++) {
        if (!grid[r * n + c]) avail[c].push(r);
      }
    }
    const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => avail[a].length - avail[b].length);
    const cntR = new Int32Array(rId);
    const cntD1 = new Int32Array(d1Id);
    const cntD2 = new Int32Array(d2Id);
    const ans = new Int32Array(n);
    const bad = [];
    let solved = false;
    for (let att = 0; att < 60 && !solved; att++) {
      cntR.fill(0);
      cntD1.fill(0);
      cntD2.fill(0);
      for (let i = 0; i < n; i++) {
        const c = order[i];
        const av = avail[c];
        let bestC = 1e9;
        let bestR = av[0];
        let ties = 0;
        for (let j = 0; j < av.length; j++) {
          const r = av[j];
          const idx = r * n + c;
          const conf = cntR[rowSeg[idx]] + cntD1[d1Seg[idx]] + cntD2[d2Seg[idx]];
          if (conf < bestC) {
            bestC = conf;
            bestR = r;
            ties = 1;
          } else if (conf === bestC) {
            ties++;
            if (rng() % ties === 0) bestR = r;
          }
        }
        ans[c] = bestR;
        const idx = bestR * n + c;
        cntR[rowSeg[idx]]++;
        cntD1[d1Seg[idx]]++;
        cntD2[d2Seg[idx]]++;
      }
      const maxSteps = Math.max(3000, n * 12);
      for (let step = 0; step < maxSteps; step++) {
        bad.length = 0;
        for (let c = 0; c < n; c++) {
          if (avail[c].length <= 1) continue;
          const idx = ans[c] * n + c;
          if (cntR[rowSeg[idx]] > 1 || cntD1[d1Seg[idx]] > 1 || cntD2[d2Seg[idx]] > 1) bad.push(c);
        }
        if (bad.length === 0) {
          let ok = true;
          for (let c = 0; c < n; c++) {
            const idx = ans[c] * n + c;
            if (cntR[rowSeg[idx]] > 1 || cntD1[d1Seg[idx]] > 1 || cntD2[d2Seg[idx]] > 1) {
              ok = false;
              break;
            }
          }
          if (ok) {
            solved = true;
            break;
          }
          break;
        }
        const c = bad[rng() % bad.length];
        const oldR = ans[c];
        const oldIdx = oldR * n + c;
        cntR[rowSeg[oldIdx]]--;
        cntD1[d1Seg[oldIdx]]--;
        cntD2[d2Seg[oldIdx]]--;
        const av = avail[c];
        let bestR = oldR;
        if (step % 150 === 149) {
          bestR = av[rng() % av.length];
        } else {
          let bestC = 1e9;
          let ties = 0;
          for (let j = 0; j < av.length; j++) {
            const r = av[j];
            const idx = r * n + c;
            const conf = cntR[rowSeg[idx]] + cntD1[d1Seg[idx]] + cntD2[d2Seg[idx]];
            if (conf < bestC) {
              bestC = conf;
              bestR = r;
              ties = 1;
            } else if (conf === bestC) {
              ties++;
              if (rng() % ties === 0) bestR = r;
            }
          }
        }
        ans[c] = bestR;
        const newIdx = bestR * n + c;
        cntR[rowSeg[newIdx]]++;
        cntD1[d1Seg[newIdx]]++;
        cntD2[d2Seg[newIdx]]++;
      }
    }
    print(Array.from(ans, (v) => v + 1).join(' '));
  }
}

solve();
printAll();
