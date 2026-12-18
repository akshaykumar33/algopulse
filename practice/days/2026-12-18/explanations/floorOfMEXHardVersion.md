# Floor of MEX (Hard Version) (Codeforces 2262A2)

- **Link:** https://codeforces.com/problemset/problem/2262/A2
- **Rating:** 1800
- **Solution:** `solutions/floorOfMEXHardVersion.js`
- **Stress test:** `stress/floorOfMEXHardVersion_stress.js`

## Key idea
For each k, blocks [jk, jk+k-1] with j<a_k must contain an element and block a_k must be empty. Mark the forbidden positions with a difference array. Then count hitting sets of the intervals with a DP on the last chosen position, plus a moving pointer that drops invalid states.

## Complexity
O(n log n)
