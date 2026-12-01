var minLights = function(lights) {
  const n = lights.length;
  const diff = new Int32Array(n + 1);

  for (let i = 0; i < n; i++) {
    const v = lights[i];
    if (v > 0) {
      const l = Math.max(0, i - v);
      const r = Math.min(n - 1, i + v);
      diff[l]++;
      diff[r + 1]--;
    }
  }

  const covered = new Uint8Array(n);
  let cur = 0;
  for (let i = 0; i < n; i++) {
    cur += diff[i];
    if (cur > 0) covered[i] = 1;
  }

  let count = 0;
  let coveredUntil = -1;
  for (let i = 0; i < n; i++) {
    if (covered[i] === 1 || i <= coveredUntil) continue;
    const pos = Math.min(n - 1, i + 1);
    coveredUntil = pos + 1;
    count++;
  }

  return count;
};

if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      console.log(JSON.stringify(minLights(JSON.parse(lines[i]))));
    }
  }
}

module.exports = minLights;
