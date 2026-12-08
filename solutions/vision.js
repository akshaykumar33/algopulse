const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const px = Number(toks[ptr++]), py = Number(toks[ptr++]), pz = Number(toks[ptr++]);
    const qx = Number(toks[ptr++]), qy = Number(toks[ptr++]), qz = Number(toks[ptr++]);
    const dx = Number(toks[ptr++]), dy = Number(toks[ptr++]), dz = Number(toks[ptr++]);
    const cx = Number(toks[ptr++]), cy = Number(toks[ptr++]), cz = Number(toks[ptr++]);
    const r = Number(toks[ptr++]);
    const pcx = cx - px, pcy = cy - py, pcz = cz - pz;
    const pcLen2 = pcx * pcx + pcy * pcy + pcz * pcz;
    const r2 = r * r;
    const visible = (t) => {
      const ux = qx + dx * t - px;
      const uy = qy + dy * t - py;
      const uz = qz + dz * t - pz;
      const u2 = ux * ux + uy * uy + uz * uz;
      const dot = ux * pcx + uy * pcy + uz * pcz;
      if (dot <= 0) return true;
      if (dot >= u2) {
        const vx = ux - pcx, vy = uy - pcy, vz = uz - pcz;
        return vx * vx + vy * vy + vz * vz > r2;
      }
      const x1 = uy * pcz - uz * pcy;
      const x2 = uz * pcx - ux * pcz;
      const x3 = ux * pcy - uy * pcx;
      return x1 * x1 + x2 * x2 + x3 * x3 > r2 * u2;
    };
    let lo = 0, hi = 1e9;
    for (let it = 0; it < 90; it++) {
      const mid = 0.5 * (lo + hi);
      if (visible(mid)) hi = mid;
      else lo = mid;
    }
    out.push(hi.toFixed(10));
  }
  console.log(out.join('\n'));
}

solve();
