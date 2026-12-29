var reverseBits = function(n) {
  let res = 0;
  let x = n >>> 0;
  for (let i = 0; i < 32; i++) {
    res = (res << 1) | (x & 1);
    x >>>= 1;
  }
  return res >>> 0;
};

if (require.main === module) {
  const tests = [
    { input: [43261596], expected: 964176192 },
    { input: [2147483644], expected: 1073741822 },
    { input: [0], expected: 0 }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = reverseBits(...tests[i].input);
    if (got === tests[i].expected) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`reverseBits: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = reverseBits;
