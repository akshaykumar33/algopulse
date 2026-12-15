var maximumRobots = function(chargeTimes, runningCosts, budget) {
    const n = chargeTimes.length;
    const dq = new Int32Array(n);
    let head = 0;
    let tail = 0;
    let left = 0;
    let sum = 0;
    let ans = 0;
    for (let right = 0; right < n; right++) {
        sum += runningCosts[right];
        while (tail > head && chargeTimes[dq[tail - 1]] <= chargeTimes[right]) {
            tail--;
        }
        dq[tail++] = right;
        while (left <= right && chargeTimes[dq[head]] + (right - left + 1) * sum > budget) {
            sum -= runningCosts[left];
            if (dq[head] === left) head++;
            left++;
        }
        const len = right - left + 1;
        if (len > ans) ans = len;
    }
    return ans;
};
