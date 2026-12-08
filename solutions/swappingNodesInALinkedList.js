var swapNodes = function(head, k) {
    let first = head;
    for (let i = 1; i < k; i++) first = first.next;
    let fast = first;
    let second = head;
    while (fast.next !== null) {
        fast = fast.next;
        second = second.next;
    }
    const tmp = first.val;
    first.val = second.val;
    second.val = tmp;
    return head;
};
