# What Does the Cow Say? (Codeforces 2261E)

- **Link:** https://codeforces.com/problemset/problem/2261/E
- **Rating:** 1800
- **Solution:** `solutions/whatDoesTheCowSay.js`
- **Stress test:** `stress/whatDoesTheCowSay_stress.js`

## Key idea
A run of opens is a downward path in the bracket forest, and each step to a child costs deleting its earlier siblings, so pref(c) = pref(v) + (pos_c-pos_v-1)/2. The answer is max(longest interior path with cost <= k, min(n/2, k + deepest root path with pref <= k)).

## Complexity
O(n log n)
