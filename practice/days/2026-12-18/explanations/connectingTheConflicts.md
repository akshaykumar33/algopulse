# Connecting the Conflicts (Codeforces 2272D)

- **Link:** https://codeforces.com/problemset/problem/2272/D
- **Rating:** 1700
- **Solution:** `solutions/connectingTheConflicts.js`
- **Stress test:** `stress/connectingTheConflicts_stress.js`

## Key idea
The total MIS is at most the sum of each tree's MIS. In a tree with n>=2, the neighbour of a leaf is excluded from some maximum independent set, so hang every other tree off that vertex as a star. If every tree is a single vertex, the star still gives the optimal k-1.

## Complexity
O(sum n)
