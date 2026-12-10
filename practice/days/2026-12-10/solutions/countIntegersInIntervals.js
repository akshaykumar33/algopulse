var CountIntervals = (function() {
    function Node(l, r) {
        this.l = l;
        this.r = r;
        this.p = Math.random();
        this.sum = r - l + 1;
        this.left = null;
        this.right = null;
    }

    function upd(node) {
        node.sum = (node.r - node.l + 1)
            + (node.left !== null ? node.left.sum : 0)
            + (node.right !== null ? node.right.sum : 0);
    }

    function splitEndLess(node, val) {
        if (node === null) return [null, null];
        if (node.r < val) {
            const pair = splitEndLess(node.right, val);
            node.right = pair[0];
            upd(node);
            return [node, pair[1]];
        }
        const pair = splitEndLess(node.left, val);
        node.left = pair[1];
        upd(node);
        return [pair[0], node];
    }

    function splitStartGreater(node, val) {
        if (node === null) return [null, null];
        if (node.l <= val) {
            const pair = splitStartGreater(node.right, val);
            node.right = pair[0];
            upd(node);
            return [node, pair[1]];
        }
        const pair = splitStartGreater(node.left, val);
        node.left = pair[1];
        upd(node);
        return [pair[0], node];
    }

    function merge(a, b) {
        if (a === null) return b;
        if (b === null) return a;
        if (a.p > b.p) {
            a.right = merge(a.right, b);
            upd(a);
            return a;
        }
        b.left = merge(a, b.left);
        upd(b);
        return b;
    }

    function CountIntervals() {
        this.root = null;
    }

    CountIntervals.prototype.add = function(left, right) {
        const p1 = splitEndLess(this.root, left);
        const p2 = splitStartGreater(p1[1], right);
        const mid = p2[0];
        let nl = left;
        let nr = right;
        if (mid !== null) {
            let cur = mid;
            while (cur.left !== null) cur = cur.left;
            if (cur.l < nl) nl = cur.l;
            cur = mid;
            while (cur.right !== null) cur = cur.right;
            if (cur.r > nr) nr = cur.r;
        }
        this.root = merge(merge(p1[0], new Node(nl, nr)), p2[1]);
    };

    CountIntervals.prototype.count = function() {
        return this.root === null ? 0 : this.root.sum;
    };

    return CountIntervals;
})();
