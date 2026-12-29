var fizzBuzz = function(n) {
  const res = new Array(n);
  for (let i = 1; i <= n; i++) {
    const d3 = i % 3 === 0;
    const d5 = i % 5 === 0;
    if (d3 && d5) res[i - 1] = 'FizzBuzz';
    else if (d3) res[i - 1] = 'Fizz';
    else if (d5) res[i - 1] = 'Buzz';
    else res[i - 1] = String(i);
  }
  return res;
};

if (require.main === module) {
  const tests = [
    { input: [3], expected: ['1', '2', 'Fizz'] },
    { input: [5], expected: ['1', '2', 'Fizz', '4', 'Buzz'] },
    { input: [15], expected: ['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz'] }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = fizzBuzz(...tests[i].input);
    if (JSON.stringify(got) === JSON.stringify(tests[i].expected)) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`fizzBuzz: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = fizzBuzz;
