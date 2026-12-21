'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const nextInt = () => Number(data[ptr++]);

const MAX_NODES = 6000010;
const ch0 = new Int32Array(MAX_NODES);
const ch1 = new Int32Array(MAX_NODES);
const cnt = new Int32Array(MAX_NODES);

function solve() {
  const t = nextInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    let s = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      a[i] = v;
      s ^= v;
    }
    let nodes = 1;
    ch0[0] = 0;
    ch1[0] = 0;
    cnt[0] = 0;
    for (let i = 0; i < n; i++) {
      const val = a[i];
      let u = 0;
      cnt[0]++;
      for (let b = 29; b >= 0; b--) {
        const bit = (val >> b) & 1;
        let nx = bit === 0 ? ch0[u] : ch1[u];
        if (nx === 0) {
          nx = nodes++;
          ch0[nx] = 0;
          ch1[nx] = 0;
          cnt[nx] = 0;
          if (bit === 0) ch0[u] = nx;
          else ch1[u] = nx;
        }
        u = nx;
        cnt[u]++;
      }
    }
    let g1 = -1;
    let g2 = -1;
    let valG1 = -1;
    for (let i = 0; i < n; i++) {
      const cand = s ^ a[i];
      if (cand > g1) {
        g2 = g1;
        g1 = cand;
        valG1 = a[i];
      } else if (cand > g2) {
        g2 = cand;
      }
    }
    let ans = 0;
    for (let j = 0; j < n; j++) {
      const target = s ^ a[j];
      let u = 0;
      let m1 = 0;
      for (let b = 29; b >= 0; b--) {
        const bit = (target >> b) & 1;
        const same = bit === 0 ? ch0[u] : ch1[u];
        if (same !== 0 && cnt[same] > 0) {
          u = same;
        } else {
          m1 |= 1 << b;
          u = bit === 0 ? ch1[u] : ch0[u];
        }
      }
      const valK1 = target ^ m1;
      const otherMax = valK1 === valG1 ? g2 : g1;
      const opt1 = m1 < otherMax ? m1 : otherMax;
      if (opt1 > ans) ans = opt1;

      let m2 = m1;
      if (cnt[u] < 2) {
        let p = 0;
        for (let b = 29; b >= 0; b--) {
          const bit = (valK1 >> b) & 1;
          p = bit === 0 ? ch0[p] : ch1[p];
          cnt[p]--;
        }
        let w = 0;
        m2 = 0;
        for (let b = 29; b >= 0; b--) {
          const bit = (target >> b) & 1;
          const same = bit === 0 ? ch0[w] : ch1[w];
          if (same !== 0 && cnt[same] > 0) {
            w = same;
          } else {
            m2 |= 1 << b;
            w = bit === 0 ? ch1[w] : ch0[w];
          }
        }
        p = 0;
        for (let b = 29; b >= 0; b--) {
          const bit = (valK1 >> b) & 1;
          p = bit === 0 ? ch0[p] : ch1[p];
          cnt[p]++;
        }
      }
      const sK1 = s ^ valK1;
      const opt2 = sK1 < m2 ? sK1 : m2;
      if (opt2 > ans) ans = opt2;
    }
    out[tc] = ans;
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
