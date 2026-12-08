var MyLinkedList = function() {
  this.head = { val: 0, next: null };
  this.size = 0;
};

MyLinkedList.prototype.get = function(index) {
  if (index < 0 || index >= this.size) return -1;
  let cur = this.head.next;
  for (let i = 0; i < index; i++) cur = cur.next;
  return cur.val;
};

MyLinkedList.prototype.addAtHead = function(val) {
  this.addAtIndex(0, val);
};

MyLinkedList.prototype.addAtTail = function(val) {
  this.addAtIndex(this.size, val);
};

MyLinkedList.prototype.addAtIndex = function(index, val) {
  if (index > this.size) return;
  if (index < 0) index = 0;
  let prev = this.head;
  for (let i = 0; i < index; i++) prev = prev.next;
  prev.next = { val, next: prev.next };
  this.size++;
};

MyLinkedList.prototype.deleteAtIndex = function(index) {
  if (index < 0 || index >= this.size) return;
  let prev = this.head;
  for (let i = 0; i < index; i++) prev = prev.next;
  prev.next = prev.next.next;
  this.size--;
};
