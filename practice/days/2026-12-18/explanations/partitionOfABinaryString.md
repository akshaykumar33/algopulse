# Partition of a Binary String (Codeforces 2283E)

- **Link:** https://codeforces.com/problemset/problem/2283/E
- **Rating:** 1900
- **Solution:** `solutions/partitionOfABinaryString.js`
- **Stress test:** `stress/partitionOfABinaryString_stress.js`

## Key idea
A mixed set is either an adjacent differing pair or an aba triple. The maximum cost is n plus the total length of alternating segments of length >= 2. The count is the product of tilings by 2s and 3s times Bell(leftover zeros) * Bell(leftover ones).

## Complexity
O(n) after O(N^2) precompute
