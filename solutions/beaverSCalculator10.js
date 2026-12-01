const fs = require('fs');

function mulMod(a, b, m) {
  const hi = b >>> 15;
  const lo = b & 32767;
  let r = (a * hi) % m;
  r = (r * 32768 + a * lo) % m;
  return r;
}

function solve() {
  const buf = fs.readFileSync(0);
  const len = buf.length;
  let pos = 0;
  const nextInt = () => {
    while (pos < len && buf[pos] <= 32) pos++;
    if (pos >= len) return -1;
    let x = 0;
    while (pos < len && buf[pos] > 32) x = x * 10 + (buf[pos++] - 48);
    return x;
  };
  const n = nextInt();
  if (n <= 0) return;
  const ks = new Int32Array(n);
  const a0s = new Int32Array(n);
  const xs = new Int32Array(n);
  const ys = new Int32Array(n);
  const ms = new Int32Array(n);
  let totalK = 0;
  let maxBad = 0;

  for (let i = 0; i < n; i++) {
    const k = nextInt(), a0 = nextInt(), x = nextInt(), y = nextInt(), m = nextInt();
    ks[i] = k; a0s[i] = a0; xs[i] = x; ys[i] = y; ms[i] = m;
    totalK += k;
    let cur = a0, bad = 0;
    if (m <= 3000000) {
      for (let j = 1; j < k; j++) {
        const nxt = (cur * x + y) % m;
        if (nxt < cur) bad++;
        cur = nxt;
      }
    } else {
      for (let j = 1; j < k; j++) {
        let nxt = mulMod(cur, x, m) + y;
        if (nxt >= m) nxt %= m;
        if (nxt < cur) bad++;
        cur = nxt;
      }
    }
    if (bad > maxBad) maxBad = bad;
  }

  const out = [String(maxBad)];
  if (totalK <= 200000) {
    const L = new Int32Array(totalK);
    const V = new Int32Array(totalK);
    const Q = new Int32Array(totalK);
    let idx = 0;
    for (let i = 0; i < n; i++) {
      const k = ks[i], x = xs[i], y = ys[i], m = ms[i];
      let cur = a0s[i], layer = 0;
      L[idx] = 0; V[idx] = cur; Q[idx] = i + 1;
      idx++;
      for (let j = 1; j < k; j++) {
        let nxt = mulMod(cur, x, m) + y;
        if (nxt >= m) nxt %= m;
        if (nxt < cur) layer++;
        cur = nxt;
        L[idx] = layer; V[idx] = cur; Q[idx] = i + 1;
        idx++;
      }
    }
    const ord = new Int32Array(totalK);
    for (let i = 0; i < totalK; i++) ord[i] = i;
    ord.sort((a, b) => {
      if (L[a] !== L[b]) return L[a] - L[b];
      if (V[a] !== V[b]) return V[a] - V[b];
      return Q[a] - Q[b];
    });
    for (let i = 0; i < totalK; i++) {
      const id = ord[i];
      out.push(V[id] + ' ' + Q[id]);
    }
  }
  console.log(out.join('\n'));
}

solve();
