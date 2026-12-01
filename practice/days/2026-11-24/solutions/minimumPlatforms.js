function findMinPlatforms(AT, DT, n) {
  const len = typeof n === 'number' ? n : AT.length;
  const at = Int32Array.from(AT).sort();
  const dt = Int32Array.from(DT).sort();
  let plat = 0, maxPlat = 0, i = 0, j = 0;
  while (i < len && j < len) {
    if (at[i] <= dt[j]) {
      plat++;
      if (plat > maxPlat) maxPlat = plat;
      i++;
    } else {
      plat--;
      j++;
    }
  }
  return maxPlat;
}

if (require.main === module) {
  const fs = require('fs');
  const tok = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (tok.length && tok[0]) {
    let ptr = 0;
    const T = parseInt(tok[ptr++], 10);
    const out = [];
    for (let tc = 0; tc < T; tc++) {
      const n = parseInt(tok[ptr++], 10);
      const at = new Array(n);
      for (let i = 0; i < n; i++) at[i] = parseInt(tok[ptr++], 10);
      const dt = new Array(n);
      for (let i = 0; i < n; i++) dt[i] = parseInt(tok[ptr++], 10);
      out.push(findMinPlatforms(at, dt, n));
    }
    console.log(out.join('\n'));
  }
}
