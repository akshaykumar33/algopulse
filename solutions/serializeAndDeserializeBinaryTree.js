var serialize = function(root) {
    if (!root) return "";
    const res = [];
    const q = [root];
    let head = 0;
    while (head < q.length) {
        const node = q[head++];
        if (node === null) {
            res.push("#");
        } else {
            res.push(node.val);
            q.push(node.left);
            q.push(node.right);
        }
    }
    while (res.length > 0 && res[res.length - 1] === "#") {
        res.pop();
    }
    return res.join(",");
};

var deserialize = function(data) {
    if (!data) return null;
    const vals = data.split(",");
    const root = new TreeNode(Number(vals[0]));
    const q = [root];
    let head = 0;
    let i = 1;
    while (head < q.length && i < vals.length) {
        const node = q[head++];
        if (vals[i] !== "#") {
            node.left = new TreeNode(Number(vals[i]));
            q.push(node.left);
        }
        i++;
        if (i < vals.length && vals[i] !== "#") {
            node.right = new TreeNode(Number(vals[i]));
            q.push(node.right);
        }
        i++;
    }
    return root;
};
