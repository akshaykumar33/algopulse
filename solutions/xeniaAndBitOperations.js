const fs = require('fs');

function solve() {
  const raw = fs.readFileSync(0, 'utf-8');
  let ptr = 0;
  const len = raw.length;
  function nextInt() {
    while (ptr < len && raw.charCodeAt(ptr) <= 32) ptr++;
    let val = 0;
    while (ptr < len) {
      const c = raw.charCodeAt(ptr);
      if (c <= 32) break;
      val = val * 10 + (c - 48);
      ptr++;
    }
    return val;
  }

  const n = nextInt();
  const m = nextInt();
  const N = 1 << n;
  const tree = new Int32Array(2 * N);
  for (let i = 0; i < N; i++) tree[N + i] = nextInt();

  let isOr = true;
  for (let half = N >> 1; half >= 1; half >>= 1) {
    const end = half << 1;
    if (isOr) {
      for (let i = half; i < end; i++) tree[i] = tree[i << 1] | tree[(i << 1) | 1];
    } else {
      for (let i = half; i < end; i++) tree[i] = tree[i << 1] ^ tree[(i << 1) | 1];
    }
    isOr = !isOr;
  }

  const out = [];
  for (let q = 0; q < m; q++) {
    const p = nextInt();
    const b = nextInt();
    let idx = N + p - 1;
    tree[idx] = b;
    let opOr = true;
    while (idx > 1) {
      idx >>= 1;
      tree[idx] = opOr ? (tree[idx << 1] | tree[(idx << 1) | 1]) : (tree[idx << 1] ^ tree[(idx << 1) | 1]);
      opOr = !opOr;
    }
    out.push(tree[1]);
  }
  console.log(out.join('\n'));
}

solve();
