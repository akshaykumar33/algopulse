var maxRatings = function(units) {
    const m = units.length;
    const n = units[0].length;
    if (n === 1) {
        let sum = 0;
        for (let i = 0; i < m; i++) {
            sum += units[i][0];
        }
        return sum;
    }

    let globalMin = Infinity;
    let sumMin2 = 0;
    let smallestMin2 = Infinity;
    for (let i = 0; i < m; i++) {
        const row = units[i];
        let min1 = Infinity;
        let min2 = Infinity;
        for (let j = 0; j < n; j++) {
            const v = row[j];
            if (v < min1) {
                min2 = min1;
                min1 = v;
            } else if (v < min2) {
                min2 = v;
            }
        }
        if (min1 < globalMin) globalMin = min1;
        sumMin2 += min2;
        if (min2 < smallestMin2) smallestMin2 = min2;
    }

    return sumMin2 - smallestMin2 + globalMin;
};
