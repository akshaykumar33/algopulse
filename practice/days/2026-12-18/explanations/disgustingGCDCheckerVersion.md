# Disgusting + GCD (Checker Version) (Codeforces 2284C2)

- **Link:** https://codeforces.com/problemset/problem/2284/C2
- **Rating:** 1700
- **Solution:** `solutions/disgustingGCDCheckerVersion.js`
- **Stress test:** `stress/disgustingGCDCheckerVersion_stress.js`

## Key idea
An operation means moving to any c>a with gcd(a,c)=1. Check 1 step (gcd(a,b)=1), then 2 steps by scanning for an intermediate c. Otherwise b-a is small, so run a level BFS on the interval with parent pointers.

## Complexity
O(small) per test
