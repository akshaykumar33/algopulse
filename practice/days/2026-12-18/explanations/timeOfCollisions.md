# Time of collisions (CodeChef CC-COLLTIME)

- **Link:** https://www.codechef.com/problems/COLLTIME
- **Rating:** 2499
- **Solution:** `solutions/timeOfCollisions.js`
- **Stress test:** `stress/timeOfCollisions_stress.js`

## Key idea
Equal-mass elastic collisions are the same as balls passing through each other, and a k-ball collision counts as C(k,2) crossings, which matches that model. So sum (xj-xi)/(vi-vj) over pairs with xi<xj and vi>vj. Sweep by x, keeping count and sum per velocity, and group the totals by velocity difference d. The final fraction uses BigInt.

## Complexity
O(41 N) per test
