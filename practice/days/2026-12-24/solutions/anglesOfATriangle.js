var internalAngles = function(sides) {
    const s = [sides[0], sides[1], sides[2]];
    s.sort((a, b) => a - b);
    const a = s[0];
    const b = s[1];
    const c = s[2];
    if (a + b <= c) return [];
    const k = 180 / Math.PI;
    const angA = Math.acos((b * b + c * c - a * a) / (2 * b * c)) * k;
    const angB = Math.acos((a * a + c * c - b * b) / (2 * a * c)) * k;
    const angC = Math.acos((a * a + b * b - c * c) / (2 * a * b)) * k;
    return [angA, angB, angC];
};
