var Solution = function(head) {
  this.head = head;
};

Solution.prototype.getRandom = function() {
  let res = this.head.val;
  let cur = this.head.next;
  let n = 2;
  while (cur) {
    if (Math.floor(Math.random() * n) === 0) res = cur.val;
    cur = cur.next;
    n++;
  }
  return res;
};
