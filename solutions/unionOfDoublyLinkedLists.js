const fs = require('fs');

function solve() {
  const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (input.length === 1 && input[0] === '') return;
  let ptr = 0;
  const n = parseInt(input[ptr++], 10);
  const l = new Int32Array(n + 1);
  const r = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    l[i] = parseInt(input[ptr++], 10);
    r[i] = parseInt(input[ptr++], 10);
  }
  const heads = [];
  const tails = [];
  for (let i = 1; i <= n; i++) {
    if (l[i] === 0) {
      let cur = i;
      while (r[cur] !== 0) {
        cur = r[cur];
      }
      heads.push(i);
      tails.push(cur);
    }
  }
  for (let j = 0; j + 1 < heads.length; j++) {
    r[tails[j]] = heads[j + 1];
    l[heads[j + 1]] = tails[j];
  }
  const out = [];
  for (let i = 1; i <= n; i++) {
    out.push(l[i] + ' ' + r[i]);
  }
  console.log(out.join('\n'));
}

solve();
