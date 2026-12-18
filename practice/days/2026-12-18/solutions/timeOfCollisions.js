const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
function nextInt() {
  while (buf[pos] !== 45 && (buf[pos] < 48 || buf[pos] > 57)) pos++;
  let neg = false;
  if (buf[pos] === 45) { neg = true; pos++; }
  let v = 0;
  while (pos < buf.length && buf[pos] >= 48 && buf[pos] <= 57) v = v * 10 + buf[pos++] - 48;
  return neg ? -v : v;
}

function gcd(a, b) { while (b) [a, b] = [b, a % b]; return a; }

function solve() {
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const xs = new Float64Array(n), vs = new Int32Array(n), ord = new Array(n);
    for (let i = 0; i < n; i++) { xs[i] = nextInt(); vs[i] = nextInt() + 20; ord[i] = i; }
    ord.sort((p, q) => xs[p] - xs[q]);
    const cnt = new Float64Array(41), sum = new Float64Array(41), tot = new Float64Array(41);
    for (const i of ord) {
      const b = vs[i], x = xs[i];
      for (let a = b + 1; a <= 40; a++) if (cnt[a]) tot[a - b] += cnt[a] * x - sum[a];
      cnt[b]++; sum[b] += x;
    }
    let num = 0n, den = 1n;
    for (let d = 1; d <= 40; d++) {
      if (!tot[d]) continue;
      const bd = BigInt(d);
      num = num * bd + BigInt(tot[d]) * den;
      den *= bd;
      const g = gcd(num, den);
      num /= g; den /= g;
    }
    const whole = num / den, rem = num % den;
    if (rem === 0n) out.push(whole.toString());
    else if (whole === 0n) out.push(`${rem}/${den}`);
    else out.push(`${whole} ${rem}/${den}`);
  }
  console.log(out.join('\n'));
}

solve();
