var deleteDuplicateFolder = function(paths) {
  const root = { ch: new Map(), id: 0 };
  for (let i = 0; i < paths.length; i++) {
    let cur = root;
    const p = paths[i];
    for (let j = 0; j < p.length; j++) {
      const name = p[j];
      let nxt = cur.ch.get(name);
      if (!nxt) {
        nxt = { ch: new Map(), id: 0 };
        cur.ch.set(name, nxt);
      }
      cur = nxt;
    }
  }
  const idMap = new Map();
  const cnt = [0];
  const dfs = (node) => {
    if (node.ch.size === 0) return 0;
    const keys = Array.from(node.ch.keys()).sort();
    const parts = [];
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const cid = dfs(node.ch.get(k));
      parts.push(k + ':' + cid);
    }
    const sig = parts.join(',');
    let id = idMap.get(sig);
    if (id === undefined) {
      id = cnt.length;
      idMap.set(sig, id);
      cnt.push(0);
    }
    node.id = id;
    cnt[id]++;
    return id;
  };
  dfs(root);
  const ans = [];
  const curPath = [];
  const collect = (node) => {
    for (const [name, child] of node.ch) {
      if (child.id !== 0 && cnt[child.id] > 1) continue;
      curPath.push(name);
      ans.push(curPath.slice());
      collect(child);
      curPath.pop();
    }
  };
  collect(root);
  return ans;
};
var solve = deleteDuplicateFolder;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    console.log(JSON.stringify(solve(...parsed)));
  }
}
module.exports = deleteDuplicateFolder;
