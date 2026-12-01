var maxGeneticDifference = function(parents, queries) {
  const n = parents.length;
  const q = queries.length;
  const adj = Array.from({ length: n }, () => []);
  let root = 0;

  for (let i = 0; i < n; i++) {
    if (parents[i] === -1) root = i;
    else adj[parents[i]].push(i);
  }

  const qByNode = Array.from({ length: n }, () => []);
  for (let i = 0; i < q; i++) {
    qByNode[queries[i][0]].push(i);
  }

  const maxNodes = 18 * n + 5;
  const ch0 = new Int32Array(maxNodes).fill(-1);
  const ch1 = new Int32Array(maxNodes).fill(-1);
  const cnt = new Int32Array(maxNodes);
  let ptr = 1;

  function add(val, delta) {
    let cur = 0;
    for (let b = 17; b >= 0; b--) {
      if (((val >> b) & 1) === 0) {
        if (ch0[cur] === -1) ch0[cur] = ptr++;
        cur = ch0[cur];
      } else {
        if (ch1[cur] === -1) ch1[cur] = ptr++;
        cur = ch1[cur];
      }
      cnt[cur] += delta;
    }
  }

  function query(val) {
    let cur = 0;
    let res = 0;
    for (let b = 17; b >= 0; b--) {
      const bit = (val >> b) & 1;
      if (bit === 0) {
        const nxt = ch1[cur];
        if (nxt !== -1 && cnt[nxt] > 0) {
          res |= (1 << b);
          cur = nxt;
        } else {
          cur = ch0[cur];
        }
      } else {
        const nxt = ch0[cur];
        if (nxt !== -1 && cnt[nxt] > 0) {
          res |= (1 << b);
          cur = nxt;
        } else {
          cur = ch1[cur];
        }
      }
    }
    return res;
  }

  const ans = new Array(q);
  const stack = [root, 0];
  while (stack.length > 0) {
    const state = stack.pop();
    const u = stack.pop();
    if (state === 0) {
      add(u, 1);
      const list = qByNode[u];
      for (let i = 0; i < list.length; i++) {
        const qi = list[i];
        ans[qi] = query(queries[qi][1]);
      }
      stack.push(u, 1);
      const nb = adj[u];
      for (let i = 0; i < nb.length; i++) {
        stack.push(nb[i], 0);
      }
    } else {
      add(u, -1);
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
      console.log(JSON.stringify(maxGeneticDifference(parsed[0], parsed[1])));
    }
  } catch (e) {}
}

module.exports = maxGeneticDifference;
