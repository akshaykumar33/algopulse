var reverseKGroup = function(head, k) {
    const dummy = new ListNode(0, head);
    let prevGroup = dummy;
    while (true) {
        let kth = prevGroup;
        for (let i = 0; i < k && kth; i++) kth = kth.next;
        if (!kth) break;
        const nextGroup = kth.next;
        let prev = nextGroup, cur = prevGroup.next;
        while (cur !== nextGroup) {
            const tmp = cur.next;
            cur.next = prev;
            prev = cur;
            cur = tmp;
        }
        const tmp = prevGroup.next;
        prevGroup.next = kth;
        prevGroup = tmp;
    }
    return dummy.next;
};
