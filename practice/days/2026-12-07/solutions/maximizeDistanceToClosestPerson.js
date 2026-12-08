var maxDistToClosest = function(seats) {
    const n = seats.length;
    let prev = -1;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        if (seats[i] === 1) {
            if (prev === -1) ans = i;
            else {
                const dist = Math.floor((i - prev) / 2);
                if (dist > ans) ans = dist;
            }
            prev = i;
        }
    }
    const tail = n - 1 - prev;
    if (tail > ans) ans = tail;
    return ans;
};
