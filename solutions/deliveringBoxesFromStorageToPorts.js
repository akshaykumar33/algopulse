var boxDelivering = function(boxes, portsCount, maxBoxes, maxWeight) {
    const n = boxes.length;
    const prefW = new Float64Array(n + 1);
    const prefC = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
        prefW[i + 1] = prefW[i] + boxes[i][1];
        prefC[i + 1] = prefC[i] + (i > 0 && boxes[i][0] !== boxes[i - 1][0] ? 1 : 0);
    }
    const dp = new Int32Array(n + 1);
    const f = new Int32Array(n + 1);
    const dq = new Int32Array(n + 1);
    let head = 0;
    let tail = 0;
    dq[tail++] = 0;
    f[0] = 0;

    for (let i = 1; i <= n; i++) {
        while (head < tail && (i - dq[head] > maxBoxes || prefW[i] - prefW[dq[head]] > maxWeight)) {
            head++;
        }
        dp[i] = f[dq[head]] + prefC[i] + 2;
        if (i < n) {
            f[i] = dp[i] - prefC[i + 1];
            while (head < tail && f[dq[tail - 1]] >= f[i]) {
                tail--;
            }
            dq[tail++] = i;
        }
    }
    return dp[n];
};
