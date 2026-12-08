var LRUCache = function(capacity) {
  this.cap = capacity;
  this.map = new Map();
};

LRUCache.prototype.get = function(key) {
  if (!this.map.has(key)) return -1;
  const val = this.map.get(key);
  this.map.delete(key);
  this.map.set(key, val);
  return val;
};

LRUCache.prototype.put = function(key, value) {
  if (this.map.has(key)) this.map.delete(key);
  else if (this.map.size >= this.cap) {
    const oldest = this.map.keys().next().value;
    this.map.delete(oldest);
  }
  this.map.set(key, value);
};
