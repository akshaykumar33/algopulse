var canFormArray = function(arr, pieces) {
    const first = new Map();
    for (let i = 0; i < pieces.length; i++) {
        first.set(pieces[i][0], pieces[i]);
    }
    let i = 0;
    while (i < arr.length) {
        const p = first.get(arr[i]);
        if (p === undefined) return false;
        for (let j = 0; j < p.length; j++) {
            if (arr[i + j] !== p[j]) return false;
        }
        i += p.length;
    }
    return true;
};
