const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const readNum = () => Number(data[ptr++]);

const MOD = 1000000007;

function mulMod(x, y, mod) {
  const yh = y >>> 15;
  const yl = y & 32767;
  const p1 = (x * yh) % mod;
  return (p1 * 32768 + x * yl) % mod;
}

function solve() {
  const N = readNum();
  const K = readNum();
  const Q = readNum();

  const a = readNum();
  const b = readNum();
  const c = readNum();
  const d = readNum();
  const e = readNum();
  const f = readNum();
  const r = readNum();
  const s = readNum();
  const t = readNum();
  const m = readNum();
  const A1 = readNum();

  let L1 = readNum();
  const La = readNum();
  const Lc = readNum();
  const Lm = readNum();
  let D1 = readNum();
  const Da = readNum();
  const Dc = readNum();
  const Dm = readNum();

  const am = a % m;
  const bm = b % m;
  const cm = c % m;
  const dm = d % m;
  const em = e % m;
  const fm = f % m;
  const tm = t % s;

  const wLen = N - K + 1;
  const W = new Int32Array(wLen);

  const dqSize = K + 1;
  const dqVal = new Int32Array(dqSize);
  const dqIdx = new Int32Array(dqSize);
  let head = 0;
  let tail = 0;

  let cur = A1;
  let tx = tm;

  dqVal[tail] = cur;
  dqIdx[tail] = 0;
  tail = (tail + 1 === dqSize) ? 0 : tail + 1;
  if (K === 1) W[0] = cur;

  for (let x = 1; x < N; x++) {
    tx = mulMod(tx, tm, s);
    const prev = cur % m;
    const prev2 = mulMod(prev, prev, m);
    if (tx <= r) {
      cur = (mulMod(am, prev2, m) + mulMod(bm, prev, m) + cm) % m;
    } else {
      cur = (mulMod(dm, prev2, m) + mulMod(em, prev, m) + fm) % m;
    }

    while (head !== tail) {
      const last = (tail === 0 ? dqSize : tail) - 1;
      if (dqVal[last] >= cur) {
        tail = last;
      } else {
        break;
      }
    }
    dqVal[tail] = cur;
    dqIdx[tail] = x;
    tail = (tail + 1 === dqSize) ? 0 : tail + 1;

    if (dqIdx[head] <= x - K) {
      head = (head + 1 === dqSize) ? 0 : head + 1;
    }
    if (x >= K - 1) {
      W[x - K + 1] = dqVal[head];
    }
  }

  let sumLo = 0;
  let sumHi = 0;
  const BASE = 1000000000000;
  let prod = 1;

  for (let i = 0; i < Q; i++) {
    L1 = (La * L1 + Lc) % Lm;
    D1 = (Da * D1 + Dc) % Dm;
    const L = L1;
    let R = L + K - 1 + D1;
    if (R >= N) R = N - 1;
    const rStart = R - K + 1;
    const v1 = W[L];
    const v2 = W[rStart];
    const mn = v1 < v2 ? v1 : v2;
    sumLo += mn;
    if (sumLo >= BASE) {
      sumHi += Math.floor(sumLo / BASE);
      sumLo %= BASE;
    }
    prod = mulMod(prod, mn % MOD, MOD);
  }

  const totalSum = BigInt(sumHi) * BigInt(BASE) + BigInt(sumLo);
  console.log(totalSum.toString() + ' ' + prod);
}

solve();
