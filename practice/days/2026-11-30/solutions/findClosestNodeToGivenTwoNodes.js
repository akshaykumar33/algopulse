var closestMeetingNode = function(edges, node1, node2) {
  const n = edges.length;
  const getDist = (start) => {
    const dist = new Int32Array(n).fill(-1);
    let cur = start;
    let d = 0;
    while (cur !== -1 && dist[cur] === -1) {
      dist[cur] = d++;
      cur = edges[cur];
    }
    return dist;
  };

  const d1 = getDist(node1);
  const d2 = getDist(node2);

  let bestNode = -1;
  let bestDist = Infinity;

  for (let i = 0; i < n; i++) {
    if (d1[i] !== -1 && d2[i] !== -1) {
      const maxD = Math.max(d1[i], d2[i]);
      if (maxD < bestDist) {
        bestDist = maxD;
        bestNode = i;
      }
    }
  }

  return bestNode;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i += 3) {
      console.log(JSON.stringify(closestMeetingNode(JSON.parse(lines[i]), JSON.parse(lines[i + 1]), JSON.parse(lines[i + 2]))));
    }
  }
}

module.exports = closestMeetingNode;
