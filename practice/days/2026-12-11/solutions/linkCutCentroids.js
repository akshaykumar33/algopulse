const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const adj = Array.from({ length: n + 1 }, () => []);
    let eu = 0;
    let ev = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = readInt();
      const v = readInt();
      if (i === 0) {
        eu = u;
        ev = v;
      }
      adj[u].push(v);
      adj[v].push(u);
    }

    const parent = new Int32Array(n + 1);
    const order = new Int32Array(n);
    const stack = [1];
    parent[1] = -1;
    let ordIdx = 0;
    while (stack.length > 0) {
      const u = stack.pop();
      order[ordIdx++] = u;
      const nb = adj[u];
      for (let i = 0; i < nb.length; i++) {
        const v = nb[i];
        if (v !== parent[u]) {
          parent[v] = u;
          stack.push(v);
        }
      }
    }

    const sub = new Int32Array(n + 1);
    sub.fill(1);
    let minMax = n + 1;
    let c1 = 0;
    let c2 = 0;
    for (let i = n - 1; i >= 0; i--) {
      const u = order[i];
      let mx = n - sub[u];
      const nb = adj[u];
      for (let j = 0; j < nb.length; j++) {
        const v = nb[j];
        if (v !== parent[u]) {
          if (sub[v] > mx) mx = sub[v];
        }
      }
      if (mx < minMax) {
        minMax = mx;
        c1 = u;
        c2 = 0;
      } else if (mx === minMax) {
        c2 = u;
      }
      if (parent[u] > 0) sub[parent[u]] += sub[u];
    }

    if (c2 === 0) {
      print(`${eu} ${ev}`);
      print(`${eu} ${ev}`);
    } else {
      let cur = c2;
      let prev = c1;
      while (adj[cur].length > 1) {
        const nb = adj[cur];
        for (let i = 0; i < nb.length; i++) {
          if (nb[i] !== prev) {
            prev = cur;
            cur = nb[i];
            break;
          }
        }
      }
      print(`${cur} ${prev}`);
      print(`${cur} ${c1}`);
    }
  }
}

solve();
printAll();
