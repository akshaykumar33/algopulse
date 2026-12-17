var findMinMoves = function(machines) {
    const n = machines.length;
    let sum = 0;
    for (const x of machines) sum += x;
    if (sum % n !== 0) return -1;
    const avg = sum / n;
    let ans = 0, bal = 0;
    for (const x of machines) {
        const diff = x - avg;
        bal += diff;
        const cur = Math.max(Math.abs(bal), diff);
        if (cur > ans) ans = cur;
    }
    return ans;
};
