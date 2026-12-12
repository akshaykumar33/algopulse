var longestValidParentheses = function(s) {
    const n = s.length;
    let best = 0;
    let left = 0;
    let right = 0;

    for (let i = 0; i < n; i++) {
        if (s[i] === '(') left++;
        else right++;
        if (left === right) {
            if (2 * right > best) best = 2 * right;
        } else if (right > left) {
            left = 0;
            right = 0;
        }
    }

    left = 0;
    right = 0;
    for (let i = n - 1; i >= 0; i--) {
        if (s[i] === '(') left++;
        else right++;
        if (left === right) {
            if (2 * left > best) best = 2 * left;
        } else if (left > right) {
            left = 0;
            right = 0;
        }
    }

    return best;
};
