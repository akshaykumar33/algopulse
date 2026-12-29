var StreamChecker = function(words) {
  this.root = {};
  this.stream = [];
  this.maxLen = 0;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (w.length > this.maxLen) this.maxLen = w.length;
    let node = this.root;
    for (let j = w.length - 1; j >= 0; j--) {
      const ch = w[j];
      let next = node[ch];
      if (next === undefined) {
        next = {};
        node[ch] = next;
      }
      node = next;
    }
    node.$ = true;
  }
};

StreamChecker.prototype.query = function(letter) {
  this.stream.push(letter);
  let node = this.root;
  const start = this.stream.length - 1;
  const stop = start - this.maxLen + 1 > 0 ? start - this.maxLen + 1 : 0;
  for (let i = start; i >= stop; i--) {
    const next = node[this.stream[i]];
    if (next === undefined) return false;
    node = next;
    if (node.$) return true;
  }
  return false;
};
