const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readInt = () => parseInt(tokens[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => {
  if (output.length > 0) console.log(output.join('\n'));
};

function solve() {
  if (tokens.length === 0) return;
  const vp = readInt();
  const vd = readInt();
  const t = readInt();
  const f = readInt();
  const c = readInt();
  if (vd <= vp) {
    print(0);
    return;
  }
  const VP = BigInt(vp);
  const VD = BigInt(vd);
  const F = BigInt(f);
  const C = BigInt(c);
  const diff = VD - VP;
  const sum = VD + VP;
  let num = BigInt(vp * t);
  let den = 1n;
  let ans = 0;
  while (num < C * den) {
    if (num * VD >= C * den * diff) break;
    ans++;
    num = num * sum + VP * F * den * diff;
    den *= diff;
  }
  print(ans);
}

solve();
printAll();
