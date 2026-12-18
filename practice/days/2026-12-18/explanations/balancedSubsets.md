# Balanced Subsets (Codeforces 2279B)

- **Link:** https://codeforces.com/problemset/problem/2279/B
- **Rating:** 1700
- **Solution:** `solutions/balancedSubsets.js`
- **Stress test:** `stress/balancedSubsets_stress.js`

## Key idea
The two largest elements are always unstable, so every other element x must be stable: s_{i+2} <= x+3 < s_{i+3}. The DP runs downward over the two smallest chosen elements (gap 1 or 2) plus a flag for r=q+1, and adds the n + C(n,2) small sets.

## Complexity
O(max a)
