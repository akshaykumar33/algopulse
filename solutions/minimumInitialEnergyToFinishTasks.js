var minimumEffort = function(tasks) {
    tasks.sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]));
    let ans = 0;
    let cur = 0;
    for (let i = 0; i < tasks.length; i++) {
        const act = tasks[i][0];
        const req = tasks[i][1];
        if (cur < req) {
            ans += req - cur;
            cur = req;
        }
        cur -= act;
    }
    return ans;
};
