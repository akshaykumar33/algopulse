var isNStraightHand = function(hand, groupSize) {
    if (hand.length % groupSize !== 0) return false;
    const freq = new Map();
    for (let i = 0; i < hand.length; i++) {
        freq.set(hand[i], (freq.get(hand[i]) || 0) + 1);
    }
    const keys = Array.from(freq.keys()).sort((a, b) => a - b);
    for (let i = 0; i < keys.length; i++) {
        const start = keys[i];
        const c = freq.get(start);
        if (c === 0) continue;
        for (let g = 0; g < groupSize; g++) {
            const have = freq.get(start + g) || 0;
            if (have < c) return false;
            freq.set(start + g, have - c);
        }
    }
    return true;
};
