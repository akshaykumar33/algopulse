var minimizeResult = function(expression) {
    const plus = expression.indexOf('+');
    const a = expression.slice(0, plus);
    const b = expression.slice(plus + 1);
    let best = Infinity;
    let ans = '';
    for (let i = 0; i < a.length; i++) {
        const left = a.slice(0, i);
        const midA = a.slice(i);
        const lVal = left.length === 0 ? 1 : Number(left);
        const mA = Number(midA);
        for (let j = 1; j <= b.length; j++) {
            const midB = b.slice(0, j);
            const right = b.slice(j);
            const rVal = right.length === 0 ? 1 : Number(right);
            const val = lVal * (mA + Number(midB)) * rVal;
            if (val < best) {
                best = val;
                ans = left + '(' + midA + '+' + midB + ')' + right;
            }
        }
    }
    return ans;
};
