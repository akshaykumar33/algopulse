var squareIsWhite = function(coordinates) {
    return ((coordinates.charCodeAt(0) - 97) + (coordinates.charCodeAt(1) - 48)) % 2 === 0;
};
