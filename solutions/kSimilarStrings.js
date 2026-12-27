var kSimilarity = function(s1, s2) {
  if (s1 === s2) return 0;

  const n = s1.length;
  const vis = new Set([s1]);
  const q = [s1];
  const dist = [0];
  let head = 0;

  while (head < q.length) {
    const cur = q[head];
    const d = dist[head];
    head++;

    let i = 0;
    while (i < n && cur[i] === s2[i]) i++;

    const arr = cur.split('');
    let perfect = -1;
    const candidates = [];

    for (let j = i + 1; j < n; j++) {
      if (arr[j] === s2[i] && arr[j] !== s2[j]) {
        if (arr[i] === s2[j]) {
          perfect = j;
          break;
        }
        candidates.push(j);
      }
    }

    const list = perfect !== -1 ? [perfect] : candidates;
    for (let k = 0; k < list.length; k++) {
      const j = list[k];
      const t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
      const nxt = arr.join('');
      arr[j] = arr[i];
      arr[i] = t;

      if (nxt === s2) return d + 1;
      if (!vis.has(nxt)) {
        vis.add(nxt);
        q.push(nxt);
        dist.push(d + 1);
      }
    }
  }

  return 0;
};
