var minOperationsToFlip = function(expression) {
    const vals = [];
    const ops = [];

    function apply() {
        const op = ops.pop();
        const b = vals.pop();
        const a = vals.pop();
        let c0;
        let c1;
        if (op === '&') {
            c0 = Math.min(a[0], b[0]);
            c1 = Math.min(a[1] + b[1], 1 + Math.min(a[1], b[1]));
        } else {
            c0 = Math.min(a[0] + b[0], 1 + Math.min(a[0], b[0]));
            c1 = Math.min(a[1], b[1]);
        }
        vals.push([c0, c1]);
    }

    for (let i = 0; i < expression.length; i++) {
        const ch = expression[i];
        if (ch === '(' || ch === '&' || ch === '|') {
            ops.push(ch);
        } else if (ch === '0') {
            vals.push([0, 1]);
            while (ops.length > 0 && ops[ops.length - 1] !== '(') apply();
        } else if (ch === '1') {
            vals.push([1, 0]);
            while (ops.length > 0 && ops[ops.length - 1] !== '(') apply();
        } else {
            ops.pop();
            while (ops.length > 0 && ops[ops.length - 1] !== '(') apply();
        }
    }

    const res = vals[0];
    return res[0] > res[1] ? res[0] : res[1];
};
