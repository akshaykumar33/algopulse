var catMouseGame = function(graph) {
  const n = graph.length;
  const total = n * n * 2;
  const color = new Uint8Array(total);
  const deg = new Int32Array(total);
  const enc = (m, c, t) => (m * n + c) * 2 + t;

  for (let m = 0; m < n; m++) {
    for (let c = 0; c < n; c++) {
      deg[enc(m, c, 0)] = graph[m].length;
      let catDeg = graph[c].length;
      for (let i = 0; i < graph[c].length; i++) {
        if (graph[c][i] === 0) {
          catDeg--;
          break;
        }
      }
      deg[enc(m, c, 1)] = catDeg;
    }
  }

  const q = new Int32Array(total);
  let head = 0;
  let tail = 0;

  for (let i = 0; i < n; i++) {
    for (let t = 0; t < 2; t++) {
      if (i !== 0) {
        const winM = enc(0, i, t);
        color[winM] = 1;
        q[tail++] = winM;
        const winC = enc(i, i, t);
        color[winC] = 2;
        q[tail++] = winC;
      }
    }
  }

  while (head < tail) {
    const id = q[head++];
    const res = color[id];
    const t = id & 1;
    const mc = id >> 1;
    const m = (mc / n) | 0;
    const c = mc % n;
    const pt = t ^ 1;

    if (pt === 0) {
      const prevs = graph[m];
      for (let i = 0; i < prevs.length; i++) {
        const pm = prevs[i];
        const pid = enc(pm, c, 0);
        if (color[pid] !== 0) continue;
        if (res === 1) {
          color[pid] = 1;
          q[tail++] = pid;
        } else {
          deg[pid]--;
          if (deg[pid] === 0) {
            color[pid] = 2;
            q[tail++] = pid;
          }
        }
      }
    } else {
      const prevs = graph[c];
      for (let i = 0; i < prevs.length; i++) {
        const pc = prevs[i];
        if (pc === 0) continue;
        const pid = enc(m, pc, 1);
        if (color[pid] !== 0) continue;
        if (res === 2) {
          color[pid] = 2;
          q[tail++] = pid;
        } else {
          deg[pid]--;
          if (deg[pid] === 0) {
            color[pid] = 1;
            q[tail++] = pid;
          }
        }
      }
    }
  }

  return color[enc(1, 2, 0)];
};
