var mergeKLists = function(lists) {
    const n = lists.length;
    if (n === 0) return null;
    const mergeTwo = (a, b) => {
        const dummy = { val: 0, next: null };
        let tail = dummy;
        while (a !== null && b !== null) {
            if (a.val <= b.val) {
                tail.next = a;
                a = a.next;
            } else {
                tail.next = b;
                b = b.next;
            }
            tail = tail.next;
        }
        tail.next = a !== null ? a : b;
        return dummy.next;
    };
    const arr = lists.slice();
    let len = arr.length;
    while (len > 1) {
        let idx = 0;
        for (let i = 0; i < len; i += 2) {
            if (i + 1 < len) {
                arr[idx++] = mergeTwo(arr[i], arr[i + 1]);
            } else {
                arr[idx++] = arr[i];
            }
        }
        len = idx;
    }
    return arr[0];
};
