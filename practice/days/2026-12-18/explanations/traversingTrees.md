# Traversing Trees (CodeChef CC-CENS20F)

- **Link:** https://www.codechef.com/problems/CENS20F
- **Rating:** 2498
- **Solution:** `solutions/traversingTrees.js`
- **Stress test:** `stress/traversingTrees_stress.js`

## Key idea
Flatten the tree with an Euler tour and keep one segment tree per depth parity. A query on V takes the range sum over its subtree in its own parity tree (excluding V), clears that range with a lazy flag and adds the sum to V. Clearing a range is not permanent, because a cleared node can collect value again later.

## Complexity
O((N+Q) log N)
