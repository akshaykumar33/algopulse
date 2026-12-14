const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  const u = new Int32Array(3005);

  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const k = parseInt(tokens[ptr++], 10);
    let mLen = 0;
    let prev = -1;
    for (let i = 0; i < n; i++) {
      const v = parseInt(tokens[ptr++], 10);
      if (v !== prev) {
        u[mLen++] = v;
        prev = v;
      }
    }

    const maxA = u[mLen - 1];
    let best = Math.floor(maxA / k);
    const lim = u[0];

    for (let m = 1; m <= lim; m++) {
      let mx = 0;
      for (let i = 0; i < mLen; i++) {
        const ai = u[i];
        let pi = Math.floor(ai / m);
        if (pi > k) pi = k;
        const val = Math.floor(ai / pi);
        if (val > mx) mx = val;
      }
      const diff = mx - m;
      if (diff < best) best = diff;
    }

    out.push(best);
  }

  console.log(out.join('\n'));
}

solve();
