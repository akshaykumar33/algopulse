var maxMatrixSum = function(matrix) {
    const n = matrix.length;
    let total = 0;
    let neg = 0;
    let minAbs = Infinity;

    for (let i = 0; i < n; i++) {
        const row = matrix[i];
        for (let j = 0; j < n; j++) {
            const v = row[j];
            if (v < 0) neg++;
            const av = v < 0 ? -v : v;
            total += av;
            if (av < minAbs) minAbs = av;
        }
    }

    return neg % 2 === 1 ? total - 2 * minAbs : total;
};
