const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const out = [];
const T = Number(input[ptr++]);

for (let t = 0; t < T; t++) {
  const n = Number(input[ptr++]);
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    const u = Number(input[ptr++]);
    const v = Number(input[ptr++]);
    adj[u].push(v);
    adj[v].push(u);
  }

  const par = new Int32Array(n + 1);
  const dep = new Int32Array(n + 1);
  const order = [];
  const stack = [1];
  par[1] = -1;
  let c0 = 0;
  let c1 = 0;

  while (stack.length > 0) {
    const u = stack.pop();
    order.push(u);
    if ((dep[u] & 1) === 0) c0++;
    else c1++;
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      const v = nbrs[i];
      if (v === par[u]) continue;
      par[v] = u;
      dep[v] = dep[u] + 1;
      stack.push(v);
    }
  }

  if (c0 === c1) {
    const uSet = [];
    const vSet = [];
    for (let i = 1; i <= n; i++) {
      if ((dep[i] & 1) === 0) uSet.push(i);
      else vSet.push(i);
    }
    out.push('1');
    out.push(uSet.join(' '));
    out.push(vSet.join(' '));
  } else {
    const uSet = [];
    const vSet = [];
    for (let i = 0; i < n; i++) {
      if ((i & 1) === 0) uSet.push(order[i]);
      else vSet.push(order[i]);
    }
    out.push('2');
    out.push(uSet.join(' '));
    out.push(vSet.join(' '));
  }
}

console.log(out.join('\n'));
