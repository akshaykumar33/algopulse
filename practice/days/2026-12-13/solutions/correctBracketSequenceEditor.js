const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  let cur = parseInt(tokens[ptr++], 10);
  const s = tokens[ptr++];
  const ops = tokens[ptr++];

  const pair = new Int32Array(n + 1);
  const st = new Int32Array(n);
  let top = 0;
  for (let i = 1; i <= n; i++) {
    if (s.charCodeAt(i - 1) === 40) {
      st[top++] = i;
    } else {
      const j = st[--top];
      pair[i] = j;
      pair[j] = i;
    }
  }

  const prev = new Int32Array(n + 2);
  const next = new Int32Array(n + 2);
  for (let i = 1; i <= n; i++) {
    prev[i] = i - 1;
    next[i] = i + 1;
  }
  next[0] = 1;
  prev[n + 1] = n;

  for (let i = 0; i < m; i++) {
    const ch = ops.charCodeAt(i);
    if (ch === 76) {
      cur = prev[cur];
    } else if (ch === 82) {
      cur = next[cur];
    } else {
      let l = cur;
      let r = pair[cur];
      if (l > r) {
        const tmp = l;
        l = r;
        r = tmp;
      }
      const lp = prev[l];
      const rn = next[r];
      next[lp] = rn;
      prev[rn] = lp;
      cur = rn <= n ? rn : lp;
    }
  }

  const out = [];
  for (let x = next[0]; x <= n; x = next[x]) {
    out.push(s[x - 1]);
  }
  console.log(out.join(''));
}

solve();
