var findLadders = function(beginWord, endWord, wordList) {
  const wordToId = new Map();
  const words = [beginWord];
  wordToId.set(beginWord, 0);

  for (let i = 0; i < wordList.length; i++) {
    const w = wordList[i];
    if (!wordToId.has(w)) {
      wordToId.set(w, words.length);
      words.push(w);
    }
  }

  if (!wordToId.has(endWord)) return [];
  const endId = wordToId.get(endWord);
  const n = words.length;
  const len = beginWord.length;

  const buckets = new Map();
  for (let i = 0; i < n; i++) {
    const w = words[i];
    for (let p = 0; p < len; p++) {
      const key = w.slice(0, p) + '*' + w.slice(p + 1);
      let list = buckets.get(key);
      if (list === undefined) {
        list = [];
        buckets.set(key, list);
      }
      list.push(i);
    }
  }

  const adj = Array.from({ length: n }, () => []);
  for (const list of buckets.values()) {
    for (let i = 0; i < list.length; i++) {
      const u = list[i];
      for (let j = i + 1; j < list.length; j++) {
        const v = list[j];
        adj[u].push(v);
        adj[v].push(u);
      }
    }
  }

  const dist = new Int32Array(n).fill(-1);
  const parents = Array.from({ length: n }, () => []);
  const queue = [0];
  let head = 0;
  dist[0] = 0;

  while (head < queue.length) {
    const u = queue[head++];
    if (dist[endId] !== -1 && dist[u] >= dist[endId]) continue;
    const dNext = dist[u] + 1;
    const neighbors = adj[u];
    for (let i = 0; i < neighbors.length; i++) {
      const v = neighbors[i];
      if (dist[v] === -1) {
        dist[v] = dNext;
        parents[v].push(u);
        queue.push(v);
      } else if (dist[v] === dNext) {
        parents[v].push(u);
      }
    }
  }

  if (dist[endId] === -1) return [];

  const res = [];
  const path = [endWord];
  const dfs = (u) => {
    if (u === 0) {
      res.push(path.slice().reverse());
      return;
    }
    const pars = parents[u];
    for (let i = 0; i < pars.length; i++) {
      const p = pars[i];
      path.push(words[p]);
      dfs(p);
      path.pop();
    }
  };

  dfs(endId);
  return res;
};
