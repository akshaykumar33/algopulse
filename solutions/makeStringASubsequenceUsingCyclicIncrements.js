var canMakeSubsequence = function(str1, str2) {
  let j = 0;
  const n = str1.length;
  const m = str2.length;
  for (let i = 0; i < n && j < m; i++) {
    const a = str1.charCodeAt(i) - 97;
    const b = str2.charCodeAt(j) - 97;
    if (a === b || (a + 1) % 26 === b) j++;
  }
  return j === m;
};
