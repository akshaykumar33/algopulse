var getXORSum = function(arr1, arr2) {
    let x1 = 0;
    for (let i = 0; i < arr1.length; i++) {
        x1 ^= arr1[i];
    }
    let x2 = 0;
    for (let i = 0; i < arr2.length; i++) {
        x2 ^= arr2[i];
    }
    return x1 & x2;
};
