var equationsPossible = function(equations) {
  const p = new Int32Array(26);
  for (let i = 0; i < 26; i++) p[i] = i;
  const find = (x) => {
    while (p[x] !== x) {
      p[x] = p[p[x]];
      x = p[x];
    }
    return x;
  };
  for (let i = 0; i < equations.length; i++) {
    const s = equations[i];
    if (s[1] === '=') {
      const a = find(s.charCodeAt(0) - 97);
      const b = find(s.charCodeAt(3) - 97);
      if (a !== b) p[a] = b;
    }
  }
  for (let i = 0; i < equations.length; i++) {
    const s = equations[i];
    if (s[1] === '!') {
      const a = find(s.charCodeAt(0) - 97);
      const b = find(s.charCodeAt(3) - 97);
      if (a === b) return false;
    }
  }
  return true;
};
