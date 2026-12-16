var FreqStack = function() {
  this.freq = new Map();
  this.group = new Map();
  this.maxFreq = 0;
};

FreqStack.prototype.push = function(val) {
  const f = (this.freq.get(val) || 0) + 1;
  this.freq.set(val, f);
  if (f > this.maxFreq) this.maxFreq = f;
  let st = this.group.get(f);
  if (!st) {
    st = [];
    this.group.set(f, st);
  }
  st.push(val);
};

FreqStack.prototype.pop = function() {
  const st = this.group.get(this.maxFreq);
  const val = st.pop();
  this.freq.set(val, this.maxFreq - 1);
  if (st.length === 0) this.maxFreq--;
  return val;
};
