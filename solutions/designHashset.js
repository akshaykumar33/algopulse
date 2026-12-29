var MyHashSet = function() {
  this.mod = 1009;
  this.buckets = new Array(this.mod);
  for (let i = 0; i < this.mod; i++) this.buckets[i] = [];
};

MyHashSet.prototype.add = function(key) {
  const b = this.buckets[key % this.mod];
  for (let i = 0; i < b.length; i++) {
    if (b[i] === key) return;
  }
  b.push(key);
};

MyHashSet.prototype.remove = function(key) {
  const b = this.buckets[key % this.mod];
  for (let i = 0; i < b.length; i++) {
    if (b[i] === key) {
      b[i] = b[b.length - 1];
      b.pop();
      return;
    }
  }
};

MyHashSet.prototype.contains = function(key) {
  const b = this.buckets[key % this.mod];
  for (let i = 0; i < b.length; i++) {
    if (b[i] === key) return true;
  }
  return false;
};

if (require.main === module) {
  const run = (ops, args) => {
    let obj = null;
    const out = [];
    for (let i = 0; i < ops.length; i++) {
      const op = ops[i];
      if (op === 'MyHashSet') {
        obj = new MyHashSet();
        out.push(null);
      } else if (op === 'add') {
        obj.add(args[i][0]);
        out.push(null);
      } else if (op === 'remove') {
        obj.remove(args[i][0]);
        out.push(null);
      } else if (op === 'contains') {
        out.push(obj.contains(args[i][0]));
      }
    }
    return out;
  };
  const tests = [
    {
      ops: ['MyHashSet', 'add', 'add', 'contains', 'contains', 'add', 'contains', 'remove', 'contains'],
      args: [[], [1], [2], [1], [3], [2], [2], [2], [2]],
      expected: [null, null, null, true, false, null, true, null, false]
    },
    {
      ops: ['MyHashSet', 'add', 'add', 'add', 'remove', 'contains', 'add', 'add', 'add', 'remove', 'contains'],
      args: [[], [1], [10001], [1], [1], [1], [7], [10007], [7], [7], [7]],
      expected: [null, null, null, null, null, false, null, null, null, null, false]
    }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = run(tests[i].ops, tests[i].args);
    if (JSON.stringify(got) === JSON.stringify(tests[i].expected)) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`designHashset: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = MyHashSet;
