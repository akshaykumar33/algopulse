const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);

  const tp = new Int32Array(m);
  const ql = new Int32Array(m);
  const qr = new Int32Array(m);
  const qv = new Int32Array(m);

  const shift = new Int32Array(n + 1);
  const ub = new Int32Array(n + 1);
  ub.fill(1000000000);

  for (let i = 0; i < m; i++) {
    const t = parseInt(tokens[ptr++], 10);
    const l = parseInt(tokens[ptr++], 10);
    const r = parseInt(tokens[ptr++], 10);
    const v = parseInt(tokens[ptr++], 10);
    tp[i] = t;
    ql[i] = l;
    qr[i] = r;
    qv[i] = v;
    if (t === 1) {
      for (let j = l; j <= r; j++) shift[j] += v;
    } else {
      for (let j = l; j <= r; j++) {
        const cand = v - shift[j];
        if (cand < ub[j]) ub[j] = cand;
      }
    }
  }

  const cur = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    if (ub[i] < -1000000000 || ub[i] > 1000000000) {
      console.log('NO');
      return;
    }
    cur[i] = ub[i];
  }

  for (let i = 0; i < m; i++) {
    const l = ql[i];
    const r = qr[i];
    const v = qv[i];
    if (tp[i] === 1) {
      for (let j = l; j <= r; j++) cur[j] += v;
    } else {
      let mx = -2147483648;
      for (let j = l; j <= r; j++) {
        if (cur[j] > mx) mx = cur[j];
      }
      if (mx !== v) {
        console.log('NO');
        return;
      }
    }
  }

  const ans = [];
  for (let i = 1; i <= n; i++) ans.push(ub[i]);
  console.log('YES\n' + ans.join(' '));
}

solve();
