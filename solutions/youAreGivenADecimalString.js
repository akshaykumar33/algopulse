'use strict';

const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim();
  if (!s) return;
  const pairCnt = new Int32Array(100);
  let prev = s.charCodeAt(0) - 48;
  for (let i = 1; i < s.length; i++) {
    const cur = s.charCodeAt(i) - 48;
    pairCnt[prev * 10 + cur]++;
    prev = cur;
  }
  const dist = new Int32Array(100);
  const q = new Int32Array(10);
  const out = [];
  for (let x = 0; x < 10; x++) {
    const row = new Array(10);
    for (let y = 0; y < 10; y++) {
      for (let u = 0; u < 10; u++) {
        const off = u * 10;
        for (let v = 0; v < 10; v++) dist[off + v] = -1;
        let qh = 0, qt = 0;
        const n1 = (u + x) % 10;
        dist[off + n1] = 1;
        q[qt++] = n1;
        const n2 = (u + y) % 10;
        if (dist[off + n2] === -1) {
          dist[off + n2] = 1;
          q[qt++] = n2;
        }
        while (qh < qt) {
          const cur = q[qh++];
          const d = dist[off + cur] + 1;
          const a1 = (cur + x) % 10;
          if (dist[off + a1] === -1) {
            dist[off + a1] = d;
            q[qt++] = a1;
          }
          const a2 = (cur + y) % 10;
          if (dist[off + a2] === -1) {
            dist[off + a2] = d;
            q[qt++] = a2;
          }
        }
      }
      let ans = 0;
      for (let k = 0; k < 100; k++) {
        if (pairCnt[k] > 0) {
          if (dist[k] === -1) {
            ans = -1;
            break;
          }
          ans += pairCnt[k] * (dist[k] - 1);
        }
      }
      row[y] = ans;
    }
    out.push(row.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
