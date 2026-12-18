var minimumTotalDistance = function(robot, factory) {
    robot.sort((a, b) => a - b);
    factory.sort((a, b) => a[0] - b[0]);
    const n = robot.length;
    let dp = new Float64Array(n + 1).fill(1e18);
    dp[0] = 0;
    for (const [pos, lim] of factory) {
        for (let j = 0; j < lim; j++) {
            for (let i = n; i >= 1; i--) {
                const cand = dp[i - 1] + Math.abs(robot[i - 1] - pos);
                if (cand < dp[i]) dp[i] = cand;
            }
        }
    }
    return dp[n];
};
