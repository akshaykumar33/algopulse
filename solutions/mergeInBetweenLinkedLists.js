var mergeInBetween = function(list1, a, b, list2) {
  let prev = list1;
  for (let i = 0; i < a - 1; i++) prev = prev.next;
  let after = prev;
  for (let i = 0; i < b - a + 2; i++) after = after.next;
  prev.next = list2;
  let tail = list2;
  while (tail.next !== null) tail = tail.next;
  tail.next = after;
  return list1;
};
