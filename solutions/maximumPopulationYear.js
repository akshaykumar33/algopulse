var maximumPopulation = function(logs) {
    const diff = new Int32Array(101);
    for (let i = 0; i < logs.length; i++) {
        diff[logs[i][0] - 1950]++;
        diff[logs[i][1] - 1950]--;
    }
    let cur = 0;
    let best = 0;
    let year = 1950;
    for (let i = 0; i <= 100; i++) {
        cur += diff[i];
        if (cur > best) {
            best = cur;
            year = 1950 + i;
        }
    }
    return year;
};
