var getCollisionTimes = function(cars) {
    const n = cars.length;
    const ans = new Array(n).fill(-1);
    const stack = new Int32Array(n);
    let top = 0;
    for (let i = n - 1; i >= 0; i--) {
        const pi = cars[i][0];
        const si = cars[i][1];
        while (top > 0) {
            const j = stack[top - 1];
            const sj = cars[j][1];
            if (si <= sj) {
                top--;
                continue;
            }
            const t = (cars[j][0] - pi) / (si - sj);
            if (ans[j] !== -1 && t >= ans[j]) {
                top--;
            } else {
                ans[i] = t;
                break;
            }
        }
        stack[top++] = i;
    }
    return ans;
};
