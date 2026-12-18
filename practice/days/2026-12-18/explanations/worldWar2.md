# World War 2 (CodeChef CC-WW2)

- **Link:** https://www.codechef.com/problems/WW2
- **Rating:** 2499
- **Solution:** `solutions/worldWar2.js`
- **Stress test:** `stress/worldWar2_stress.js`

## Key idea
From an odd row a step must go diagonally (column +-1), and from an even row it can go to any of the 3 neighbours. Multiply a 2-row transfer matrix A*B to power floor((N-1)/2), then apply one extra A when N-1 is odd. Matrix powers are cached per M, and 15-bit splitting avoids BigInt.

## Complexity
O(M^3 log N) per distinct M
