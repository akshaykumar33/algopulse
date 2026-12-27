var isValid = function(code) {
  const n = code.length;
  const stack = [];
  let i = 0;
  while (i < n) {
    if (i > 0 && stack.length === 0) return false;
    if (code.startsWith('<![CDATA[', i)) {
      if (stack.length === 0) return false;
      const j = code.indexOf(']]>', i + 9);
      if (j === -1) return false;
      i = j + 3;
    } else if (code.startsWith('</', i)) {
      const j = code.indexOf('>', i + 2);
      if (j === -1) return false;
      const tag = code.slice(i + 2, j);
      if (stack.length === 0 || stack[stack.length - 1] !== tag) return false;
      stack.pop();
      i = j + 1;
    } else if (code[i] === '<') {
      const j = code.indexOf('>', i + 1);
      if (j === -1) return false;
      const tag = code.slice(i + 1, j);
      if (tag.length < 1 || tag.length > 9) return false;
      for (let k = 0; k < tag.length; k++) {
        const ch = tag.charCodeAt(k);
        if (ch < 65 || ch > 90) return false;
      }
      stack.push(tag);
      i = j + 1;
    } else {
      if (stack.length === 0) return false;
      i++;
    }
  }
  return stack.length === 0;
};

if (require.main === module) {
  const testCases = [
    { input: ['<DIV>This is the first line <![CDATA[<div>]]></DIV>'], expected: true },
    { input: ['<DIV>>>  ![cdata[]] <![CDATA[<div>]>]]>]]>>]</DIV>'], expected: true },
    { input: ['<A>  <B> </A>   </B>'], expected: false }
  ];
  let passed = 0;
  testCases.forEach((tc, idx) => {
    const actual = isValid(...tc.input);
    const ok = JSON.stringify(actual) === JSON.stringify(tc.expected);
    if (ok) passed++;
    console.log(`${ok ? '[PASS]' : '[FAIL]'} #${idx + 1}: expected ${tc.expected}, got ${actual}`);
  });
  console.log(`${passed}/${testCases.length} passed`);
}

module.exports = isValid;
