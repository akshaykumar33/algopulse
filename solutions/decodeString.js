var decodeString = function(s) {
  const numStk = [];
  const strStk = [];
  let curStr = '';
  let k = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch >= '0' && ch <= '9') {
      k = k * 10 + (ch.charCodeAt(0) - 48);
    } else if (ch === '[') {
      numStk.push(k);
      strStk.push(curStr);
      k = 0;
      curStr = '';
    } else if (ch === ']') {
      const rep = numStk.pop();
      const prev = strStk.pop();
      curStr = prev + curStr.repeat(rep);
    } else {
      curStr += ch;
    }
  }
  return curStr;
};
