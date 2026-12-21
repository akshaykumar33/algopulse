var calculate = function(s) {
    let res = 0;
    let num = 0;
    let sign = 1;
    const stack = [];
    for (let i = 0; i < s.length; i++) {
        const code = s.charCodeAt(i);
        if (code >= 48 && code <= 57) {
            num = num * 10 + (code - 48);
        } else if (code === 43) {
            res += sign * num;
            num = 0;
            sign = 1;
        } else if (code === 45) {
            res += sign * num;
            num = 0;
            sign = -1;
        } else if (code === 40) {
            stack.push(res, sign);
            res = 0;
            sign = 1;
        } else if (code === 41) {
            res += sign * num;
            num = 0;
            const prevSign = stack.pop();
            const prevRes = stack.pop();
            res = prevRes + prevSign * res;
        }
    }
    return res + sign * num;
};
