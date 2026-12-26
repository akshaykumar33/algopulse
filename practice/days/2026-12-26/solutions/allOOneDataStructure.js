class BucketNode {
  constructor(count) {
    this.count = count;
    this.keys = new Set();
    this.prev = null;
    this.next = null;
  }
}

var AllOne = function() {
  this.head = new BucketNode(0);
  this.tail = new BucketNode(0);
  this.head.next = this.tail;
  this.tail.prev = this.head;
  this.map = new Map();
};

AllOne.prototype._insertAfter = function(node, newNode) {
  newNode.prev = node;
  newNode.next = node.next;
  node.next.prev = newNode;
  node.next = newNode;
};

AllOne.prototype._removeNode = function(node) {
  node.prev.next = node.next;
  node.next.prev = node.prev;
};

AllOne.prototype.inc = function(key) {
  if (this.map.has(key)) {
    const cur = this.map.get(key);
    cur.keys.delete(key);
    const nextCount = cur.count + 1;
    let nextNode = cur.next;
    if (nextNode === this.tail || nextNode.count !== nextCount) {
      nextNode = new BucketNode(nextCount);
      this._insertAfter(cur, nextNode);
    }
    nextNode.keys.add(key);
    this.map.set(key, nextNode);
    if (cur.keys.size === 0) this._removeNode(cur);
  } else {
    let first = this.head.next;
    if (first === this.tail || first.count !== 1) {
      first = new BucketNode(1);
      this._insertAfter(this.head, first);
    }
    first.keys.add(key);
    this.map.set(key, first);
  }
};

AllOne.prototype.dec = function(key) {
  const cur = this.map.get(key);
  cur.keys.delete(key);
  if (cur.count === 1) {
    this.map.delete(key);
  } else {
    const prevCount = cur.count - 1;
    let prevNode = cur.prev;
    if (prevNode === this.head || prevNode.count !== prevCount) {
      prevNode = new BucketNode(prevCount);
      this._insertAfter(cur.prev, prevNode);
    }
    prevNode.keys.add(key);
    this.map.set(key, prevNode);
  }
  if (cur.keys.size === 0) this._removeNode(cur);
};

AllOne.prototype.getMaxKey = function() {
  if (this.tail.prev === this.head) return '';
  return this.tail.prev.keys.values().next().value;
};

AllOne.prototype.getMinKey = function() {
  if (this.head.next === this.tail) return '';
  return this.head.next.keys.values().next().value;
};

if (require.main === module) {
  const obj = new AllOne();
  const out = [];
  obj.inc('hello');
  obj.inc('hello');
  out.push(obj.getMaxKey());
  out.push(obj.getMinKey());
  obj.inc('leet');
  out.push(obj.getMaxKey());
  out.push(obj.getMinKey());
  obj.dec('leet');
  out.push(obj.getMinKey());
  obj.dec('hello');
  obj.dec('hello');
  out.push(obj.getMaxKey());
  out.push(obj.getMinKey());
  const expected = ['hello', 'hello', 'hello', 'leet', 'hello', '', ''];
  const ok = JSON.stringify(out) === JSON.stringify(expected);
  console.log((ok ? '[PASS]' : '[FAIL]') + ' Test #1: expected ' + JSON.stringify(expected) + ', got ' + JSON.stringify(out));
  if (!ok) process.exit(1);
}

module.exports = AllOne;
