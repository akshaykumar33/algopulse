var mirrorReflection = function(p, q) {
    while ((p & 1) === 0 && (q & 1) === 0) {
        p >>= 1;
        q >>= 1;
    }
    if ((p & 1) === 0) return 2;
    if ((q & 1) === 0) return 0;
    return 1;
};
