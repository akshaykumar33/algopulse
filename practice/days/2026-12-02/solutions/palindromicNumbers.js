const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let idx = 0;

const readInt = () => parseInt(tokens[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function mulMod(a, b, m) {
  const ahi = Math.floor(a / 262144);
  const alo = a - ahi * 262144;
  return (((ahi * b) % m) * 262144 + alo * b) % m;
}

function powMod(a, e, m) {
  let res = 1;
  a %= m;
  while (e > 0) {
    if (e % 2 === 1) res = mulMod(res, a, m);
    a = mulMod(a, a, m);
    e = (e - (e % 2)) / 2;
  }
  return res;
}

const smallPrimes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 0; i < smallPrimes.length; i++) {
    const p = smallPrimes[i];
    if (n === p) return true;
    if (n % p === 0) return false;
  }
  if (n < 1369) return true;
  let d = n - 1;
  let s = 0;
  while (d % 2 === 0) {
    d /= 2;
    s++;
  }
  const bases = [2, 3, 5, 7, 11];
  for (let i = 0; i < 5; i++) {
    const a = bases[i];
    if (a >= n) break;
    let x = powMod(a, d, n);
    if (x === 1 || x === n - 1) continue;
    let comp = true;
    for (let r = 1; r < s; r++) {
      x = mulMod(x, x, n);
      if (x === n - 1) {
        comp = false;
        break;
      }
    }
    if (comp) return false;
  }
  return true;
}

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function rho(n) {
  for (let c = 1; ; c++) {
    let x = 2;
    let y = 2;
    let d = 1;
    while (d === 1) {
      x = (mulMod(x, x, n) + c) % n;
      y = (mulMod(y, y, n) + c) % n;
      y = (mulMod(y, y, n) + c) % n;
      d = gcd(x > y ? x - y : y - x, n);
    }
    if (d < n) return d;
  }
}

const pf = [];

function getDivs(n) {
  pf.length = 0;
  for (let i = 0; i < smallPrimes.length; i++) {
    const p = smallPrimes[i];
    while (n % p === 0) {
      pf.push(p);
      n /= p;
    }
  }
  if (n > 1) {
    const st = [n];
    while (st.length > 0) {
      const cur = st.pop();
      if (cur <= 1) continue;
      if (isPrime(cur)) {
        pf.push(cur);
        continue;
      }
      const d = rho(cur);
      st.push(d, cur / d);
    }
  }
  pf.sort((a, b) => a - b);
  const divs = [1];
  let i = 0;
  while (i < pf.length) {
    const p = pf[i];
    let cnt = 0;
    while (i < pf.length && pf[i] === p) {
      cnt++;
      i++;
    }
    const len = divs.length;
    let pw = 1;
    for (let k = 0; k < cnt; k++) {
      pw *= p;
      for (let j = 0; j < len; j++) divs.push(divs[j] * pw);
    }
  }
  return divs;
}

function minBase(n) {
  if (n <= 2) return n + 1;
  let lim3 = Math.floor(Math.cbrt(n));
  while ((lim3 + 1) * (lim3 + 1) * (lim3 + 1) <= n) lim3++;
  while (lim3 * lim3 * lim3 > n) lim3--;
  for (let b = 2; b <= lim3; b++) {
    let x = n;
    let rev = 0;
    while (x > 0) {
      const d = x % b;
      rev = rev * b + d;
      x = (x - d) / b;
    }
    if (rev === n) return b;
  }
  let lim2 = Math.floor(Math.sqrt(n));
  while ((lim2 + 1) * (lim2 + 1) <= n) lim2++;
  while (lim2 * lim2 > n) lim2--;
  const cut = lim2 < 30000 ? lim2 : 30000;
  for (let b = lim3 + 1; b <= cut; b++) {
    if (((n / (b * b)) | 0) === n % b) return b;
  }
  if (lim2 > 30000) {
    const maxA = Math.floor(n / (30001 * 30001));
    for (let a = maxA; a >= 1; a--) {
      const divs = getDivs(n - a);
      let best = Infinity;
      for (let i = 0; i < divs.length; i++) {
        const b = divs[i];
        if (b > 30000 && b <= lim2 && ((n / (b * b)) | 0) === a && b < best) {
          best = b;
        }
      }
      if (best !== Infinity) return best;
    }
  }
  const divs = getDivs(n);
  let best = n + 1;
  for (let i = 0; i < divs.length; i++) {
    const d = divs[i];
    const b = n / d - 1;
    if (b > d && b < best) best = b;
  }
  return best;
}

function solve() {
  if (!tokens.length) return;
  const T = readInt();
  const memo = new Map();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let ans = memo.get(n);
    if (ans === undefined) {
      ans = minBase(n);
      memo.set(n, ans);
    }
    print(ans);
  }
}

solve();
printAll();
