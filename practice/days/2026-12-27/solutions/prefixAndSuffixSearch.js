var WordFilter = function(words) {
  this.map = new Map();
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const len = w.length;
    for (let p = 1; p <= len; p++) {
      const pref = w.slice(0, p);
      for (let s = 0; s < len; s++) {
        this.map.set(pref + '#' + w.slice(s), i);
      }
    }
  }
};

WordFilter.prototype.f = function(pref, suff) {
  const res = this.map.get(pref + '#' + suff);
  return res === undefined ? -1 : res;
};
