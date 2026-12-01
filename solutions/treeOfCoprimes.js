var getCoprimes = function(nums, edges) {
  const n = nums.length;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  function gcd(a, b) {
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  }

  const cop = Array.from({ length: 51 }, () => []);
  for (let a = 1; a <= 50; a++) {
    for (let b = 1; b <= 50; b++) {
      if (gcd(a, b) === 1) cop[a].push(b);
    }
  }

  const ans = new Array(n).fill(-1);
  const lastNode = new Int32Array(51).fill(-1);
  const lastDepth = new Int32Array(51).fill(-1);
  const savedNode = new Int32Array(n);
  const savedDepth = new Int32Array(n);

  const stack = [0, -1, 0, 0];
  while (stack.length > 0) {
    const state = stack.pop();
    const depth = stack.pop();
    const p = stack.pop();
    const u = stack.pop();
    const val = nums[u];

    if (state === 0) {
      let bestD = -1;
      let bestU = -1;
      const list = cop[val];
      for (let i = 0; i < list.length; i++) {
        const c = list[i];
        if (lastDepth[c] > bestD) {
          bestD = lastDepth[c];
          bestU = lastNode[c];
        }
      }
      ans[u] = bestU;

      savedNode[u] = lastNode[val];
      savedDepth[u] = lastDepth[val];
      lastNode[val] = u;
      lastDepth[val] = depth;

      stack.push(u, p, depth, 1);
      const nb = adj[u];
      for (let i = 0; i < nb.length; i++) {
        const v = nb[i];
        if (v !== p) stack.push(v, u, depth + 1, 0);
      }
    } else {
      lastNode[val] = savedNode[u];
      lastDepth[val] = savedDepth[u];
    }
  }

  return ans;
};

if (require.main === module) {
  const fs = require('fs');
  try {
    const raw = fs.readFileSync(0, 'utf-8').trim();
    if (raw) {
      const parsed = JSON.parse(raw);
      console.log(JSON.stringify(getCoprimes(parsed[0], parsed[1])));
    }
  } catch (e) {}
}

module.exports = getCoprimes;
