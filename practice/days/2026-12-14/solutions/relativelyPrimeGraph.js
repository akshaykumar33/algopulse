const fs = require('fs');

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const n = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);

  if (n === 1 || m < n - 1) {
    console.log('Impossible');
    return;
  }

  const edges = [];
  for (let u = 1; u <= n && edges.length < m; u++) {
    for (let v = u + 1; v <= n && edges.length < m; v++) {
      if (gcd(u, v) === 1) {
        edges.push(`${u} ${v}`);
      }
    }
  }

  if (edges.length < m) {
    console.log('Impossible');
  } else {
    console.log('Possible\n' + edges.join('\n'));
  }
}

solve();
