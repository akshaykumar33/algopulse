var isRationalEqual = function(s, t) {
  const toFrac = (str) => {
    const dot = str.indexOf('.');
    if (dot === -1) return [BigInt(str), 1n];
    const intPart = str.slice(0, dot);
    const rest = str.slice(dot + 1);
    const lp = rest.indexOf('(');
    if (lp === -1) {
      const m = BigInt(rest.length);
      const base = 10n ** m;
      const b = rest.length > 0 ? BigInt(rest) : 0n;
      return [BigInt(intPart) * base + b, base];
    }
    const nonRep = rest.slice(0, lp);
    const rep = rest.slice(lp + 1, rest.length - 1);
    const m = BigInt(nonRep.length);
    const k = BigInt(rep.length);
    const p10m = 10n ** m;
    const p10k1 = 10n ** k - 1n;
    const b = nonRep.length > 0 ? BigInt(nonRep) : 0n;
    const c = BigInt(rep);
    const num = (BigInt(intPart) * p10m + b) * p10k1 + c;
    const den = p10m * p10k1;
    return [num, den];
  };
  const [n1, d1] = toFrac(s);
  const [n2, d2] = toFrac(t);
  return n1 * d2 === n2 * d1;
};

if (require.main === module) {
  const tests = [
    { input: ['0.(52)', '0.5(25)'], expected: true },
    { input: ['0.1666(6)', '0.166(66)'], expected: true },
    { input: ['0.9(9)', '1.'], expected: true },
    { input: ['0.0(0)', '0'], expected: true },
    { input: ['1.0(9)', '1.1'], expected: true },
    { input: ['0.(3)', '0.3333'], expected: false },
    { input: ['9999.9999(9)', '10000'], expected: true }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = isRationalEqual(...tests[i].input);
    const ok = got === tests[i].expected;
    if (ok) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`equalRationalNumbers: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = isRationalEqual;
