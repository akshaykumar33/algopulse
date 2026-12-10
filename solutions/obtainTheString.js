const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  function nextTok() {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    const start = ptr;
    while (ptr < len && raw.charCodeAt(ptr) > 32) ptr++;
    return raw.slice(start, ptr);
  }

  const T = parseInt(nextTok(), 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const s = nextTok();
    const t = nextTok();
    const m = s.length;
    const nxt = new Int32Array((m + 1) * 26);
    const base = m * 26;
    for (let c = 0; c < 26; c++) nxt[base + c] = -1;
    for (let i = m - 1; i >= 0; i--) {
      const cur = i * 26;
      const prv = (i + 1) * 26;
      for (let c = 0; c < 26; c++) nxt[cur + c] = nxt[prv + c];
      nxt[cur + (s.charCodeAt(i) - 97)] = i;
    }

    let ans = 1;
    let pos = 0;
    for (let i = 0; i < t.length; i++) {
      const c = t.charCodeAt(i) - 97;
      if (nxt[c] === -1) {
        ans = -1;
        break;
      }
      const go = nxt[pos * 26 + c];
      if (go === -1) {
        ans++;
        pos = nxt[c] + 1;
      } else {
        pos = go + 1;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
