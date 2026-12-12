var recoverFromPreorder = function(traversal) {
    const n = traversal.length;
    const stack = [];
    let i = 0;

    while (i < n) {
        let d = 0;
        while (i < n && traversal[i] === '-') {
            d++;
            i++;
        }
        let val = 0;
        while (i < n && traversal[i] >= '0' && traversal[i] <= '9') {
            val = val * 10 + (traversal.charCodeAt(i) - 48);
            i++;
        }
        const node = new TreeNode(val);
        while (stack.length > d) {
            stack.pop();
        }
        if (stack.length > 0) {
            const parent = stack[stack.length - 1];
            if (parent.left === null) {
                parent.left = node;
            } else {
                parent.right = node;
            }
        }
        stack.push(node);
    }

    return stack[0];
};
