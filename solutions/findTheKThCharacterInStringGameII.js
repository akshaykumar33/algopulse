var kthCharacter = function(k, operations) {
    const idx = BigInt(k) - 1n;
    let shifts = 0;
    for (let i = 0; i < operations.length; i++) {
        if ((idx >> BigInt(i)) & 1n) {
            shifts += operations[i];
        }
    }
    return String.fromCharCode(97 + (shifts % 26));
};
