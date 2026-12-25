var removeInvalidParentheses = function(s) {
  let remL = 0;
  let remR = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      remL++;
    } else if (s[i] === ')') {
      if (remL > 0) remL--;
      else remR++;
    }
  }
  const ans = new Set();
  const n = s.length;
  const dfs = (idx, l, r, bal, cur) => {
    if (idx === n) {
      if (l === 0 && r === 0 && bal === 0) ans.add(cur);
      return;
    }
    const ch = s[idx];
    if (ch === '(') {
      if (l > 0) dfs(idx + 1, l - 1, r, bal, cur);
      dfs(idx + 1, l, r, bal + 1, cur + ch);
    } else if (ch === ')') {
      if (r > 0) dfs(idx + 1, l, r - 1, bal, cur);
      if (bal > 0) dfs(idx + 1, l, r, bal - 1, cur + ch);
    } else {
      dfs(idx + 1, l, r, bal, cur + ch);
    }
  };
  dfs(0, remL, remR, 0, '');
  return Array.from(ans);
};

module.exports = removeInvalidParentheses;
