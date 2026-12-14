const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const c = BigInt(tokens[ptr++]);
  const a = new Array(n);
  const b = new Array(n);
  let allZero = true;
  for (let i = 0; i < n; i++) {
    a[i] = BigInt(tokens[ptr++]);
    b[i] = BigInt(tokens[ptr++]);
    if (a[i] > 0n) allZero = false;
  }
  const nb = BigInt(n);
  if (allZero) {
    console.log(c === nb ? -1 : 0);
    return;
  }
  if (c < nb) {
    console.log(0);
    return;
  }
  let hi = -1n;
  const need = c - nb + 1n;
  for (let i = 0; i < n; i++) {
    if (a[i] > 0n) {
      const lim = (need * b[i] + a[i] - 1n) / a[i];
      if (hi === -1n || lim < hi) hi = lim;
    }
  }
  function daysGe(x, target) {
    let sum = nb;
    for (let i = 0; i < n; i++) {
      sum += (a[i] * x) / b[i];
      if (sum >= target) return true;
    }
    return false;
  }
  function lowerBound(target) {
    let lo = 1n;
    let r = hi;
    while (lo < r) {
      const mid = (lo + r) >> 1n;
      if (daysGe(mid, target)) r = mid;
      else lo = mid + 1n;
    }
    return lo;
  }
  const l = lowerBound(c);
  const r = lowerBound(c + 1n);
  console.log((r - l).toString());
}

solve();
