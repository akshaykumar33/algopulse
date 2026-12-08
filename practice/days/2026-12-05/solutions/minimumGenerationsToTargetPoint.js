var minGenerations = function(points, target) {
  const enc = (x, y, z) => x * 49 + y * 7 + z;
  const tgt = enc(target[0], target[1], target[2]);
  const seen = new Uint8Array(343);
  const xs = [];
  const ys = [];
  const zs = [];
  for (let i = 0; i < points.length; i++) {
    const [x, y, z] = points[i];
    const code = enc(x, y, z);
    if (code === tgt) return 0;
    if (!seen[code]) {
      seen[code] = 1;
      xs.push(x);
      ys.push(y);
      zs.push(z);
    }
  }
  let gen = 0;
  while (true) {
    gen++;
    const curN = xs.length;
    const nxtX = [];
    const nxtY = [];
    const nxtZ = [];
    for (let i = 0; i < curN; i++) {
      for (let j = i + 1; j < curN; j++) {
        const nx = (xs[i] + xs[j]) >> 1;
        const ny = (ys[i] + ys[j]) >> 1;
        const nz = (zs[i] + zs[j]) >> 1;
        const code = enc(nx, ny, nz);
        if (code === tgt) return gen;
        if (!seen[code]) {
          seen[code] = 1;
          nxtX.push(nx);
          nxtY.push(ny);
          nxtZ.push(nz);
        }
      }
    }
    if (nxtX.length === 0) return -1;
    for (let i = 0; i < nxtX.length; i++) {
      xs.push(nxtX[i]);
      ys.push(nxtY[i]);
      zs.push(nxtZ[i]);
    }
  }
};
