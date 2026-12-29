var isPalindrome = function(head) {
  if (head === null || head.next === null) return true;
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }
  let prev = null;
  let cur = slow;
  while (cur !== null) {
    const nxt = cur.next;
    cur.next = prev;
    prev = cur;
    cur = nxt;
  }
  let p1 = head;
  let p2 = prev;
  let ok = true;
  while (p2 !== null) {
    if (p1.val !== p2.val) {
      ok = false;
      break;
    }
    p1 = p1.next;
    p2 = p2.next;
  }
  return ok;
};

if (require.main === module) {
  function ListNode(val, next) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
  const buildList = (arr) => {
    const dummy = new ListNode(0);
    let cur = dummy;
    for (let i = 0; i < arr.length; i++) {
      cur.next = new ListNode(arr[i]);
      cur = cur.next;
    }
    return dummy.next;
  };
  const tests = [
    { input: [buildList([1, 2, 2, 1])], expected: true },
    { input: [buildList([1, 2])], expected: false },
    { input: [buildList([1, 2, 3, 2, 1])], expected: true },
    { input: [buildList([7])], expected: true }
  ];
  let pass = 0;
  for (let i = 0; i < tests.length; i++) {
    const got = isPalindrome(...tests[i].input);
    if (got === tests[i].expected) pass++;
    else console.log('FAIL', i + 1, tests[i].expected, got);
  }
  console.log(`palindromeLinkedList: ${pass}/${tests.length} passed`);
  if (pass !== tests.length) process.exit(1);
}

module.exports = isPalindrome;
