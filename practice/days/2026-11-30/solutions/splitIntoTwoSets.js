const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const n = parseInt(tokens[ptr++], 10);

  const adj = Array(n + 1).fill(0).map(() => []);
  const degrees = Array(n + 1).fill(0);
  let possible = true;

  for (let i = 0; i < n; i++) {
    const u = parseInt(tokens[ptr++], 10);
    const v = parseInt(tokens[ptr++], 10);

    if (u === v) {
      possible = false;
    }
    adj[u].push(v);
    adj[v].push(u);
    degrees[u]++;
    degrees[v]++;
  }

  if (!possible) {
    return "NO";
  }

  for (let i = 1; i <= n; i++) {
    if (degrees[i] !== 2) {
      possible = false;
      break;
    }
  }

  if (!possible) {
    return "NO";
  }

  const visited = Array(n + 1).fill(false);
  let numComponents = 0;

  for (let i = 1; i <= n; i++) {
    if (!visited[i]) {
      numComponents++;
      const stack = [i];
      visited[i] = true;
      let nodesInComponent = 0;
      let edgesInComponent = 0;

      while (stack.length > 0) {
        const u = stack.pop();
        nodesInComponent++;

        for (const v of adj[u]) {
          edgesInComponent++;
          if (!visited[v]) {
            visited[v] = true;
            stack.push(v);
          }
        }
      }
      edgesInComponent /= 2; // Each edge was counted twice
      if (nodesInComponent !== edgesInComponent) {
        return "NO"; // Not a cycle
      }
    }
  }

  return "YES";
}

const out = [];
const t = parseInt(tokens[ptr++], 10);
for (let i = 0; i < t; i++) {
  out.push(solve());
}
console.log(out.join('\n'));
