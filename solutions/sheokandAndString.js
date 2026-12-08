const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const strs = new Array(n);
  let totalLen = 1;
  for (let i = 0; i < n; i++) {
    strs[i] = toks[ptr++];
    totalLen += strs[i].length;
  }
  const q = parseInt(toks[ptr++], 10);
  const qr = new Int32Array(q);
  const qp = new Array(q);
  const qIdx = new Int32Array(q);
  for (let i = 0; i < q; i++) {
    qr[i] = parseInt(toks[ptr++], 10);
    qp[i] = toks[ptr++];
    qIdx[i] = i;
  }
  qIdx.sort((a, b) => qr[a] - qr[b]);

  const ch = new Int32Array(totalLen * 26);
  const end = new Uint8Array(totalLen);
  let nodes = 1;

  function insert(s) {
    let cur = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i) - 97;
      const nxt = ch[cur * 26 + c];
      if (nxt === 0) {
        ch[cur * 26 + c] = nodes;
        cur = nodes++;
      } else {
        cur = nxt;
      }
    }
    end[cur] = 1;
  }

  function query(p) {
    let cur = 0;
    let res = '';
    for (let i = 0; i < p.length; i++) {
      const c = p.charCodeAt(i) - 97;
      const nxt = ch[cur * 26 + c];
      if (nxt === 0) break;
      res += p[i];
      cur = nxt;
    }
    while (end[cur] === 0) {
      for (let c = 0; c < 26; c++) {
        const nxt = ch[cur * 26 + c];
        if (nxt !== 0) {
          res += String.fromCharCode(97 + c);
          cur = nxt;
          break;
        }
      }
    }
    return res;
  }

  const ans = new Array(q);
  let added = 0;
  for (let i = 0; i < q; i++) {
    const idx = qIdx[i];
    const r = qr[idx];
    while (added < r) insert(strs[added++]);
    ans[idx] = query(qp[idx]);
  }
  console.log(ans.join('\n'));
}

solve();
