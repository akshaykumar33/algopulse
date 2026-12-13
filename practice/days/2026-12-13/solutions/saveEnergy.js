const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  const k = BigInt(tokens[0]);
  const d = BigInt(tokens[1]);
  const t = BigInt(tokens[2]);
  const p = ((k + d - 1n) / d) * d;
  const c = p + k;
  const total = 2n * t;
  const q = total / c;
  const rem = total % c;
  if (rem <= 2n * k) {
    const whole = q * p + rem / 2n;
    const half = rem % 2n;
    console.log(half === 1n ? whole.toString() + '.5' : whole.toString() + '.0');
  } else {
    const whole = q * p + rem - k;
    console.log(whole.toString() + '.0');
  }
}

solve();
