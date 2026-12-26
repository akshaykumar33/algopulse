const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let num = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    pos++;
  }
  return num;
}

const MOD = 1000000007n;
const output = [];

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    let onePos = -1;
    for (let i = 0; i < n; i++) {
      a[i] = readInt();
      if (a[i] === 1) onePos = i;
    }

    const q = readInt();

    if (onePos === 0) {
      const nb = BigInt(n);
      for (let i = 0; i < q; i++) {
        let r = 0n;
        while (pos < len && data.charCodeAt(pos) <= 32) pos++;
        while (pos < len) {
          const c = data.charCodeAt(pos);
          if (c <= 32) break;
          r = r * 10n + BigInt(c - 48);
          pos++;
        }
        let ans;
        if (n === 1) {
          ans = r % MOD;
        } else if (r === 1n) {
          ans = 1n;
        } else if (r % nb === 1n) {
          ans = (r / nb) % MOD;
        } else {
          ans = ((r + nb - 1n) / nb) % MOD;
        }
        output.push(ans.toString());
      }
      continue;
    }

    const pref = new BigUint64Array(n + 1);
    let blockSum = 0n;

    if (onePos === n - 1) {
      for (let i = 0; i < n - 1; i++) {
        const take = BigInt((a[i] & 1) === 0 ? a[i] : a[i] - 1);
        pref[i + 1] = (pref[i] + take) % MOD;
      }
      pref[n] = (pref[n - 1] + 1n) % MOD;
      blockSum = pref[n];
      const nb = BigInt(n);

      for (let i = 0; i < q; i++) {
        let r = 0n;
        while (pos < len && data.charCodeAt(pos) <= 32) pos++;
        while (pos < len) {
          const c = data.charCodeAt(pos);
          if (c <= 32) break;
          r = r * 10n + BigInt(c - 48);
          pos++;
        }
        const rounds = r / nb;
        const rem = Number(r % nb);
        let ans = ((rounds % MOD) * blockSum) % MOD;
        if (rem > 0) {
          let extra;
          if (rem === n) {
            extra = pref[n];
          } else {
            extra = (pref[rem - 1] + BigInt(a[rem - 1])) % MOD;
          }
          ans = (ans + extra) % MOD;
        }
        output.push(ans.toString());
      }
      continue;
    }

    if (onePos === -1) {
      for (let i = 0; i < n - 1; i++) {
        const take = BigInt((a[i] & 1) === 0 ? a[i] : a[i] - 1);
        pref[i + 1] = (pref[i] + take) % MOD;
      }
      const lastOdd = BigInt((a[n - 1] & 1) === 1 ? a[n - 1] : a[n - 1] - 1);
      pref[n] = (pref[n - 1] + lastOdd) % MOD;
      blockSum = pref[n];
      const fullLast = (pref[n - 1] + BigInt(a[n - 1])) % MOD;
      const nb = BigInt(n);

      for (let i = 0; i < q; i++) {
        let r = 0n;
        while (pos < len && data.charCodeAt(pos) <= 32) pos++;
        while (pos < len) {
          const c = data.charCodeAt(pos);
          if (c <= 32) break;
          r = r * 10n + BigInt(c - 48);
          pos++;
        }
        const rounds = r / nb;
        const rem = Number(r % nb);
        let ans;
        if (rem === 0) {
          let effRounds = ((rounds - 1n) % MOD + MOD) % MOD;
          ans = (effRounds * blockSum + fullLast) % MOD;
        } else {
          const extra = (pref[rem - 1] + BigInt(a[rem - 1])) % MOD;
          ans = ((rounds % MOD) * blockSum + extra) % MOD;
        }
        output.push(ans.toString());
      }
      continue;
    }

    const p = onePos;
    for (let i = 0; i < n; i++) {
      let take = 0n;
      if (i === p - 1) {
        take = BigInt((a[i] & 1) === 1 ? a[i] : a[i] - 1);
      } else if (i === p) {
        take = 0n;
      } else if (i === n - 1) {
        take = BigInt((a[i] & 1) === 1 ? a[i] : a[i] - 1);
      } else {
        take = BigInt((a[i] & 1) === 0 ? a[i] : a[i] - 1);
      }
      pref[i + 1] = (pref[i] + take) % MOD;
    }
    blockSum = pref[n];

    const prefEven = new BigUint64Array(p + 1);
    for (let i = 0; i < p; i++) {
      const take = BigInt((a[i] & 1) === 0 ? a[i] : a[i] - 1);
      prefEven[i + 1] = (prefEven[i] + take) % MOD;
    }

    const fullLast = (pref[n - 1] + BigInt(a[n - 1])) % MOD;
    const nb = BigInt(n);

    for (let i = 0; i < q; i++) {
      let r = 0n;
      while (pos < len && data.charCodeAt(pos) <= 32) pos++;
      while (pos < len) {
        const c = data.charCodeAt(pos);
        if (c <= 32) break;
        r = r * 10n + BigInt(c - 48);
        pos++;
      }
      const rounds = r / nb;
      const rem = Number(r % nb);
      let ans;
      if (rem === 0) {
        let effRounds = ((rounds - 1n) % MOD + MOD) % MOD;
        ans = (effRounds * blockSum + fullLast) % MOD;
      } else {
        const idx = rem - 1;
        let extra;
        if (idx < p) {
          extra = (prefEven[idx] + BigInt(a[idx])) % MOD;
        } else if (idx === p) {
          extra = (prefEven[p] + 1n) % MOD;
        } else {
          extra = (pref[idx] + BigInt(a[idx])) % MOD;
        }
        ans = ((rounds % MOD) * blockSum + extra) % MOD;
      }
      output.push(ans.toString());
    }
  }
}

solve();
console.log(output.join('\n'));
