const fs = require('fs');
const raw = fs.readFileSync(0, 'utf8').trim();
const parts = raw.split('.');
const intPart = Number(parts[0]);
const fracStr = (parts[1] || '').padEnd(3, '0').slice(0, 3);
const K = BigInt(intPart * 1000 + Number(fracStr));
const k = Number(K) / 1000;

let m = 1;
let lhs = 1000n;
let rhs = K;
const TH = 1000n;
while (true) {
  const nLhs = lhs * 2n * TH;
  const nRhs = rhs * K;
  if (nLhs <= nRhs) {
    m++;
    lhs = nLhs;
    rhs = nRhs;
  } else {
    break;
  }
}

const r = 2 / k;
const nodes = [];
for (let i = 0; i < m; i++) {
  nodes.push({ len: Math.pow(r, m - 1 - i), left: null, right: null });
}

const merges = [];
const active = nodes.slice();
while (active.length > 1) {
  active.sort((a, b) => a.len - b.len);
  const a = active[0];
  const b = active[1];
  active[1] = active[active.length - 1];
  active.pop();
  active[0] = active[active.length - 1];
  active.pop();
  const parent = { len: a.len + b.len, left: a, right: b };
  active.push(parent);
  merges.push(parent);
}

const totalSum = active[0].len;
const nodeIdx = new Map();
nodeIdx.set(active[0], 0);
let nextIdx = 1;

const out = [String(2 * m)];
for (let i = merges.length - 1; i >= 0; i--) {
  const p = merges[i];
  const idx = nodeIdx.get(p);
  const newIdx = nextIdx++;
  nodeIdx.set(p.left, idx);
  nodeIdx.set(p.right, newIdx);
  out.push(idx + ' ' + (p.right.len / totalSum).toFixed(12));
}

const leafList = nodes.map((nd) => ({ idx: nodeIdx.get(nd), len: nd.len / totalSum }));
leafList.sort((a, b) => b.len - a.len);
for (let i = 0; i < leafList.length; i++) {
  out.push(leafList[i].idx + ' ' + (leafList[i].len / 2).toFixed(12));
}

console.log(out.join('\n'));
