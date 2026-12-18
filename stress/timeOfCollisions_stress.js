const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/timeOfCollisions.js');
const g = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
let inp = '', exp = [], T = 500;
inp += T + '\n';
for (let t = 0; t < T; t++) {
  const n = 1 + Math.floor(Math.random() * 8);
  const xs = new Set(); while (xs.size < n) xs.add(Math.floor(Math.random() * 41) - 20);
  const balls = [...xs].map(x => [x, Math.floor(Math.random() * 9) - 4]);
  inp += n + '\n' + balls.map(b => b.join(' ')).join('\n') + '\n';
  let N = 0n, Dn = 1n;
  for (const [x1, v1] of balls) for (const [x2, v2] of balls) if (x1 < x2 && v1 > v2) {
    const p = BigInt(x2 - x1), q = BigInt(v1 - v2);
    N = N * q + p * Dn; Dn *= q; const gg = g(N, Dn); N /= gg; Dn /= gg;
  }
  const w = N / Dn, r = N % Dn;
  exp.push(r === 0n ? `${w}` : w === 0n ? `${r}/${Dn}` : `${w} ${r}/${Dn}`);
}
const got = execSync(`node "${sol}"`, { input: inp }).toString().trim();
console.log(got === exp.join('\n') ? 'ok' : 'MISMATCH');
