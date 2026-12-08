var sortList = function(head) {
  if (!head || !head.next) return head;
  let slow = head;
  let fast = head.next;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  const mid = slow.next;
  slow.next = null;
  let l = sortList(head);
  let r = sortList(mid);
  const dummy = new ListNode(0);
  let tail = dummy;
  while (l && r) {
    if (l.val <= r.val) {
      tail.next = l;
      l = l.next;
    } else {
      tail.next = r;
      r = r.next;
    }
    tail = tail.next;
  }
  tail.next = l || r;
  return dummy.next;
};
