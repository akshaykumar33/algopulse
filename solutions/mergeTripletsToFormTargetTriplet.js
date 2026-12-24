var mergeTriplets = function(triplets, target) {
    const tx = target[0];
    const ty = target[1];
    const tz = target[2];
    let ok0 = false;
    let ok1 = false;
    let ok2 = false;
    for (let i = 0; i < triplets.length; i++) {
        const a = triplets[i][0];
        const b = triplets[i][1];
        const c = triplets[i][2];
        if (a <= tx && b <= ty && c <= tz) {
            if (a === tx) ok0 = true;
            if (b === ty) ok1 = true;
            if (c === tz) ok2 = true;
            if (ok0 && ok1 && ok2) return true;
        }
    }
    return false;
};
