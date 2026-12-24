var maximumSumOfHeights = function(heights) {
    const n = heights.length;
    const left = new Array(n);
    const right = new Array(n);
    const stack = [];
    for (let i = 0; i < n; i++) {
        while (stack.length > 0 && heights[stack[stack.length - 1]] > heights[i]) {
            stack.pop();
        }
        if (stack.length === 0) {
            left[i] = (i + 1) * heights[i];
        } else {
            const prev = stack[stack.length - 1];
            left[i] = left[prev] + (i - prev) * heights[i];
        }
        stack.push(i);
    }
    stack.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (stack.length > 0 && heights[stack[stack.length - 1]] > heights[i]) {
            stack.pop();
        }
        if (stack.length === 0) {
            right[i] = (n - i) * heights[i];
        } else {
            const next = stack[stack.length - 1];
            right[i] = right[next] + (next - i) * heights[i];
        }
        stack.push(i);
    }
    let ans = 0;
    for (let i = 0; i < n; i++) {
        const cur = left[i] + right[i] - heights[i];
        if (cur > ans) ans = cur;
    }
    return ans;
};
