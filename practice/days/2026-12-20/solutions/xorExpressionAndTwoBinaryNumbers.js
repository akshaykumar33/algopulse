const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = Number(data[ptr++]);
    const k = Number(data[ptr++]);
    const s = data[ptr++];
    const z = data[ptr++];
    let xs = 0;
    let xz = 0;
    let xv = 0;
    for (let i = 0; i < n; i++) {
      const a = s.charCodeAt(i);
      const b = z.charCodeAt(i);
      if (a === 49) xs++;
      if (b === 49) xz++;
      if (a !== b) xv++;
    }
    const ws = BigInt(xs) * BigInt(n - xs);
    const wz = BigInt(xz) * BigInt(n - xz);
    const wv = BigInt(xv) * BigInt(n - xv);
    let cs = 1;
    let cz = 1;
    let cv = 0;
    let pa = 1;
    let pb = 0;
    let pc = 0;
    for (let i = 0; i < k; i++) {
      cv += pa;
      cz += pb;
      cs += pc;
      const npa = pb + pc;
      const npb = pa + pc;
      const npc = pa + pb;
      pa = npa;
      pb = npb;
      pc = npc;
    }
    const ans = BigInt(cs) * ws + BigInt(cz) * wz + BigInt(cv) * wv;
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
