var nearestPalindromic = function(n) {
  const len = n.length;
  const target = BigInt(n);
  const cands = new Set();
  cands.add(10n ** BigInt(len) + 1n);
  if (len > 1) cands.add(10n ** BigInt(len - 1) - 1n);
  else cands.add(0n);

  const halfLen = (len + 1) >> 1;
  const pref = BigInt(n.slice(0, halfLen));
  const odd = (len & 1) === 1;
  for (let d = -1n; d <= 1n; d++) {
    const p = pref + d;
    if (p < 0n) continue;
    const s = p.toString();
    const tail = (odd ? s.slice(0, -1) : s).split('').reverse().join('');
    cands.add(BigInt(s + tail));
  }

  cands.delete(target);
  let best = null;
  let bestDiff = null;
  for (const c of cands) {
    const diff = c > target ? c - target : target - c;
    if (best === null || diff < bestDiff || (diff === bestDiff && c < best)) {
      best = c;
      bestDiff = diff;
    }
  }
  return best.toString();
};

if (require.main === module) {
  const tests = [
    { input: ['123'], expected: '121' },
    { input: ['1'], expected: '0' },
    { input: ['10'], expected: '9' },
    { input: ['1000'], expected: '999' },
    { input: ['99'], expected: '101' },
    { input: ['12345'], expected: '12321' },
    { input: ['999999999999999999'], expected: '1000000000000000001' }
  ];
  let pass = 0;
  for (const t of tests) {
    const got = nearestPalindromic(...t.input);
    const ok = got === t.expected;
    if (ok) pass++;
    console.log(ok ? 'PASS' : 'FAIL', t.expected, got);
  }
  console.log(`${pass}/${tests.length}`);
}

module.exports = nearestPalindromic;
