# Good Substrings (Codeforces 2276E)

- **Link:** https://codeforces.com/problemset/problem/2276/E
- **Rating:** 1800
- **Solution:** `solutions/goodSubstrings.js`
- **Stress test:** `stress/goodSubstrings_stress.js`

## Key idea
For each l, the bad right endpoints form the interval [A(l), B(l)-1], where A and B are the greedy ends of 2025 and 2026. Subtract the bad count from i(n-i+1) using difference arrays of a constant term and a term linear in i.

## Complexity
O(n)
