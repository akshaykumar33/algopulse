var totalWaviness = function(num1, num2) {
    let ans = 0;
    const d = new Int32Array(7);
    for (let x = num1; x <= num2; x++) {
        if (x < 100) continue;
        let len = 0;
        let t = x;
        while (t > 0) { d[len++] = t % 10; t = Math.floor(t / 10); }
        for (let i = 1; i < len - 1; i++) {
            if ((d[i] > d[i - 1] && d[i] > d[i + 1]) || (d[i] < d[i - 1] && d[i] < d[i + 1])) {
                ans++;
            }
        }
    }
    return ans;
};
