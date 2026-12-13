var maxPathSum = function(root) {
    let ans = -Infinity;
    const stack = [root];
    const order = [];
    while (stack.length > 0) {
        const node = stack.pop();
        order.push(node);
        if (node.left !== null) stack.push(node.left);
        if (node.right !== null) stack.push(node.right);
    }
    const gain = new Map();
    for (let i = order.length - 1; i >= 0; i--) {
        const node = order[i];
        const lg = node.left !== null ? gain.get(node.left) : 0;
        const rg = node.right !== null ? gain.get(node.right) : 0;
        const leftBest = lg > 0 ? lg : 0;
        const rightBest = rg > 0 ? rg : 0;
        const cur = node.val + leftBest + rightBest;
        if (cur > ans) ans = cur;
        gain.set(node, node.val + (leftBest > rightBest ? leftBest : rightBest));
    }
    return ans;
};
